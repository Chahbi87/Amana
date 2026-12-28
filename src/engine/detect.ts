import { detectSeedPhrases } from "./bip39";
import {
  isValidBitcoinBase58Address,
  isValidBitcoinBech32,
  isValidWif,
  looksLikeSolanaAddress,
} from "./encoding";
import { isValidIban, normalizeIban } from "./iban";
import { digitsOnly, luhnValid } from "./luhn";
import {
  CATEGORY_PRIORITY,
  DEFAULT_TOGGLES,
  type DetectorToggles,
  type Finding,
} from "./types";

const EMAIL_RE =
  /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;

const ETH_ADDRESS_RE = /\b0x[a-fA-F0-9]{40}\b/g;
const ETH_PRIV_RE = /\b(?:0x)?[a-fA-F0-9]{64}\b/g;

const JWT_RE = /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g;

const API_KEY_PATTERNS: RegExp[] = [
  /\bsk-ant-[A-Za-z0-9_-]{20,}\b/g,
  /\bsk-proj-[A-Za-z0-9_-]{20,}\b/g,
  /\bsk-[A-Za-z0-9_-]{20,}\b/g,
  /\bghp_[A-Za-z0-9]{20,}\b/g,
  /\bgho_[A-Za-z0-9]{20,}\b/g,
  /\bghu_[A-Za-z0-9]{20,}\b/g,
  /\bghs_[A-Za-z0-9]{20,}\b/g,
  /\bghr_[A-Za-z0-9]{20,}\b/g,
  /\bgithub_pat_[A-Za-z0-9_]{20,}\b/g,
  /\bAKIA[0-9A-Z]{16}\b/g,
];

const WIF_RE = /\b[5KL][1-9A-HJ-NP-Za-km-z]{50,51}\b/g;
const BTC_BECH32_RE = /\bbc1[a-z0-9]{25,87}\b/gi;
const BTC_BASE58_RE = /\b[13][a-km-zA-HJ-NP-Z1-9]{25,34}\b/g;
const SOL_RE = /\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/g;

const IBAN_RE =
  /\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]){11,30}\b/gi;

const CARD_RE = /\b(?:\d[ -]*?){13,19}\b/g;

function pushMatches(
  text: string,
  re: RegExp,
  category: Finding["category"],
  label: string,
  accept: (value: string) => boolean,
  out: Finding[],
): void {
  re.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text)) !== null) {
    const value = match[0];
    if (!accept(value)) continue;
    out.push({
      category,
      label,
      start: match.index,
      end: match.index + value.length,
      value,
    });
  }
}

function detectPrivateKeys(text: string): Finding[] {
  const out: Finding[] = [];
  pushMatches(text, ETH_PRIV_RE, "private_key", "PRIVATE_KEY", (value) => {
    const hex = value.startsWith("0x") || value.startsWith("0X") ? value.slice(2) : value;
    if (hex.length !== 64) return false;
    // Reject trivial repeated patterns that are almost never real keys in prose,
    // but still flag mixed hex. All-zero is a known dummy and should still mask.
    return /[a-fA-F]/.test(hex) || /[0-9]/.test(hex);
  }, out);
  pushMatches(text, WIF_RE, "private_key", "PRIVATE_KEY", isValidWif, out);
  return out;
}

function detectApiKeys(text: string): Finding[] {
  const out: Finding[] = [];
  for (const re of API_KEY_PATTERNS) {
    pushMatches(text, re, "api_key", "API_KEY", () => true, out);
  }
  pushMatches(text, JWT_RE, "api_key", "API_KEY", (value) => {
    const parts = value.split(".");
    return parts.length === 3 && parts.every((p) => p.length >= 8);
  }, out);
  return out;
}

function detectEthWallets(text: string): Finding[] {
  const out: Finding[] = [];
  pushMatches(text, ETH_ADDRESS_RE, "eth_wallet", "ETH_WALLET", () => true, out);
  return out;
}

function detectBtcWallets(text: string): Finding[] {
  const out: Finding[] = [];
  pushMatches(
    text,
    BTC_BECH32_RE,
    "btc_wallet",
    "BTC_WALLET",
    isValidBitcoinBech32,
    out,
  );
  pushMatches(
    text,
    BTC_BASE58_RE,
    "btc_wallet",
    "BTC_WALLET",
    isValidBitcoinBase58Address,
    out,
  );
  return out;
}

function detectSolWallets(text: string): Finding[] {
  const out: Finding[] = [];
  pushMatches(
    text,
    SOL_RE,
    "sol_wallet",
    "SOL_WALLET",
    looksLikeSolanaAddress,
    out,
  );
  return out;
}

function detectEmails(text: string): Finding[] {
  const out: Finding[] = [];
  pushMatches(text, EMAIL_RE, "email", "EMAIL", (value) => {
    if (value.includes("..")) return false;
    const [local, domain] = value.split("@");
    if (!local || !domain) return false;
    if (domain.startsWith("-") || domain.endsWith("-") || domain.startsWith(".")) {
      return false;
    }
    return true;
  }, out);
  return out;
}

function detectIbans(text: string): Finding[] {
  const out: Finding[] = [];
  pushMatches(text, IBAN_RE, "iban", "IBAN", (value) => isValidIban(value), out);
  return out;
}

function cardBrandOk(digits: string): boolean {
  if (/^4/.test(digits) && [13, 16, 19].includes(digits.length)) return true;
  if (/^5[1-5]/.test(digits) && digits.length === 16) return true;
  if (/^2[2-7]/.test(digits) && digits.length === 16) return true;
  if (/^3[47]/.test(digits) && digits.length === 15) return true;
  if (/^6(?:011|5)/.test(digits) && digits.length === 16) return true;
  // Fallback: any Luhn-valid 13–19 digit PAN-shaped number.
  return digits.length >= 13 && digits.length <= 19;
}

function detectCards(text: string): Finding[] {
  const out: Finding[] = [];
  pushMatches(text, CARD_RE, "credit_card", "CREDIT_CARD", (value) => {
    const digits = digitsOnly(value);
    if (digits.length < 13 || digits.length > 19) return false;
    if (/^(\d)\1+$/.test(digits)) return false;
    if (!cardBrandOk(digits)) return false;
    return luhnValid(digits);
  }, out);
  return out;
}

function overlaps(a: Finding, b: Finding): boolean {
  return a.start < b.end && b.start < a.end;
}

export function resolveOverlaps(findings: Finding[]): Finding[] {
  const ranked = [...findings].sort((a, b) => {
    const len = b.end - b.start - (a.end - a.start);
    if (len !== 0) return len;
    const pri = CATEGORY_PRIORITY[b.category] - CATEGORY_PRIORITY[a.category];
    if (pri !== 0) return pri;
    return a.start - b.start;
  });
  const chosen: Finding[] = [];
  for (const finding of ranked) {
    if (chosen.some((c) => overlaps(c, finding))) continue;
    chosen.push(finding);
  }
  return chosen.sort((a, b) => a.start - b.start);
}

export function detect(
  text: string,
  toggles: DetectorToggles = DEFAULT_TOGGLES,
): Finding[] {
  if (!text) return [];
  const findings: Finding[] = [];
  if (toggles.seed_phrase) findings.push(...detectSeedPhrases(text));
  if (toggles.private_key) findings.push(...detectPrivateKeys(text));
  if (toggles.api_key) findings.push(...detectApiKeys(text));
  if (toggles.eth_wallet) findings.push(...detectEthWallets(text));
  if (toggles.btc_wallet) findings.push(...detectBtcWallets(text));
  if (toggles.sol_wallet) findings.push(...detectSolWallets(text));
  if (toggles.email) findings.push(...detectEmails(text));
  if (toggles.iban) findings.push(...detectIbans(text));
  if (toggles.credit_card) findings.push(...detectCards(text));
  return resolveOverlaps(findings);
}

export function countByCategory(
  findings: Finding[],
): Partial<Record<Finding["category"], number>> {
  const counts: Partial<Record<Finding["category"], number>> = {};
  for (const finding of findings) {
    counts[finding.category] = (counts[finding.category] ?? 0) + 1;
  }
  return counts;
}

export { normalizeIban };
