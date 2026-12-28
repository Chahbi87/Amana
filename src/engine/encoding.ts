import { sha256d } from "./sha256";

const BASE58 =
  "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const BASE58_MAP = new Map<string, number>(
  [...BASE58].map((ch, i) => [ch, i]),
);

export function decodeBase58(input: string): Uint8Array | null {
  if (!input) return null;
  let zeros = 0;
  while (zeros < input.length && input[zeros] === "1") zeros++;

  const bytes: number[] = [];
  for (let i = zeros; i < input.length; i++) {
    const val = BASE58_MAP.get(input[i]);
    if (val === undefined) return null;
    let carry = val;
    for (let j = 0; j < bytes.length; j++) {
      carry += bytes[j] * 58;
      bytes[j] = carry & 0xff;
      carry >>= 8;
    }
    while (carry > 0) {
      bytes.push(carry & 0xff);
      carry >>= 8;
    }
  }

  const out = new Uint8Array(zeros + bytes.length);
  for (let i = 0; i < bytes.length; i++) {
    out[out.length - 1 - i] = bytes[i];
  }
  return out;
}

export function isBase58Check(input: string): boolean {
  const decoded = decodeBase58(input);
  if (!decoded || decoded.length < 5) return false;
  const payload = decoded.subarray(0, decoded.length - 4);
  const checksum = decoded.subarray(decoded.length - 4);
  const hash = sha256d(payload);
  return (
    hash[0] === checksum[0] &&
    hash[1] === checksum[1] &&
    hash[2] === checksum[2] &&
    hash[3] === checksum[3]
  );
}

export function base58CheckPayload(input: string): Uint8Array | null {
  if (!isBase58Check(input)) return null;
  const decoded = decodeBase58(input);
  if (!decoded) return null;
  return decoded.subarray(0, decoded.length - 4);
}

const BECH32 = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";
const BECH32_MAP = new Map<string, number>(
  [...BECH32].map((ch, i) => [ch, i]),
);

function bech32Polymod(values: number[]): number {
  const gen = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
  let chk = 1;
  for (const v of values) {
    const b = chk >>> 25;
    chk = ((chk & 0x1ffffff) << 5) ^ v;
    for (let i = 0; i < 5; i++) {
      if ((b >>> i) & 1) chk ^= gen[i];
    }
  }
  return chk >>> 0;
}

function bech32HrpExpand(hrp: string): number[] {
  const out: number[] = [];
  for (let i = 0; i < hrp.length; i++) out.push(hrp.charCodeAt(i) >> 5);
  out.push(0);
  for (let i = 0; i < hrp.length; i++) out.push(hrp.charCodeAt(i) & 31);
  return out;
}

function convertBits(
  data: number[],
  from: number,
  to: number,
  pad: boolean,
): number[] | null {
  let acc = 0;
  let bits = 0;
  const out: number[] = [];
  const maxv = (1 << to) - 1;
  for (const value of data) {
    if (value < 0 || value >> from !== 0) return null;
    acc = (acc << from) | value;
    bits += from;
    while (bits >= to) {
      bits -= to;
      out.push((acc >> bits) & maxv);
    }
  }
  if (pad) {
    if (bits > 0) out.push((acc << (to - bits)) & maxv);
  } else if (bits >= from || ((acc << (to - bits)) & maxv) !== 0) {
    return null;
  }
  return out;
}

export function isValidBitcoinBech32(address: string): boolean {
  if (address !== address.toLowerCase() && address !== address.toUpperCase()) {
    return false;
  }
  const addr = address.toLowerCase();
  if (!addr.startsWith("bc1")) return false;
  const pos = addr.lastIndexOf("1");
  if (pos < 1 || pos + 7 > addr.length || addr.length > 90) return false;
  const hrp = addr.slice(0, pos);
  const dataChars = addr.slice(pos + 1);
  const data: number[] = [];
  for (const ch of dataChars) {
    const v = BECH32_MAP.get(ch);
    if (v === undefined) return false;
    data.push(v);
  }
  const polymod = bech32Polymod([...bech32HrpExpand(hrp), ...data]);
  const spec = polymod === 1 ? "bech32" : polymod === 0x2bc830a3 ? "bech32m" : null;
  if (!spec) return false;
  const payload = data.slice(0, -6);
  if (payload.length === 0) return false;
  const witver = payload[0];
  const program = convertBits(payload.slice(1), 5, 8, false);
  if (!program) return false;
  if (witver > 16) return false;
  if (program.length < 2 || program.length > 40) return false;
  if (witver === 0 && program.length !== 20 && program.length !== 32) return false;
  if (witver === 0 && spec !== "bech32") return false;
  if (witver !== 0 && spec !== "bech32m") return false;
  return true;
}

export function isValidBitcoinBase58Address(address: string): boolean {
  if (address.length < 26 || address.length > 35) return false;
  if (!(address.startsWith("1") || address.startsWith("3"))) return false;
  const payload = base58CheckPayload(address);
  if (!payload || payload.length !== 21) return false;
  const version = payload[0];
  if (address.startsWith("1") && version !== 0x00) return false;
  if (address.startsWith("3") && version !== 0x05) return false;
  return true;
}

export function isValidWif(key: string): boolean {
  if (key.length !== 51 && key.length !== 52) return false;
  const first = key[0];
  if (first !== "5" && first !== "K" && first !== "L") return false;
  const payload = base58CheckPayload(key);
  if (!payload) return false;
  if (payload[0] !== 0x80) return false;
  if (payload.length === 33 && first === "5") return true;
  if (
    payload.length === 34 &&
    payload[33] === 0x01 &&
    (first === "K" || first === "L")
  ) {
    return true;
  }
  return false;
}

const BASE58_RE = /^[1-9A-HJ-NP-Za-km-z]+$/;

export function looksLikeSolanaAddress(value: string): boolean {
  if (value.length < 32 || value.length > 44) return false;
  if (!BASE58_RE.test(value)) return false;
  if (isValidBitcoinBase58Address(value) || isValidWif(value)) return false;
  const decoded = decodeBase58(value);
  if (!decoded || decoded.length !== 32) return false;
  let digits = 0;
  let upper = 0;
  let lower = 0;
  for (const ch of value) {
    if (ch >= "0" && ch <= "9") digits++;
    else if (ch >= "A" && ch <= "Z") upper++;
    else if (ch >= "a" && ch <= "z") lower++;
  }
  if (digits === 0) return false;
  if (upper === 0 && lower === 0) return false;
  // Typical Solana pubkeys are 43–44 chars and mix case; shorter hits need stronger mix.
  if (value.length >= 43) return upper > 0 && lower > 0;
  return digits >= 2 && upper > 0 && lower > 0;
}
