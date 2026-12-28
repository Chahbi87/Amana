import { BIP39_ENGLISH, BIP39_ENGLISH_SET } from "./bip39-wordlist";
import { sha256 } from "./sha256";
import type { Finding } from "./types";

const WORD_INDEX = new Map<string, number>(
  BIP39_ENGLISH.map((word, i) => [word, i]),
);

const SEED_LENGTHS = [24, 21, 18, 15, 12] as const;

interface Token {
  word: string;
  start: number;
  end: number;
}

function tokenizeWords(text: string): Token[] {
  const tokens: Token[] = [];
  const re = /[A-Za-z]+/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text)) !== null) {
    tokens.push({
      word: match[0].toLowerCase(),
      start: match.index,
      end: match.index + match[0].length,
    });
  }
  return tokens;
}

function bitsFromWords(words: string[]): number[] | null {
  const bits: number[] = [];
  for (const word of words) {
    const index = WORD_INDEX.get(word);
    if (index === undefined) return null;
    for (let i = 10; i >= 0; i--) bits.push((index >> i) & 1);
  }
  return bits;
}

export function isValidBip39Checksum(words: string[]): boolean {
  if (![12, 15, 18, 21, 24].includes(words.length)) return false;
  const bits = bitsFromWords(words);
  if (!bits) return false;
  const total = bits.length;
  const checksumBits = total / 33;
  const entropyBits = total - checksumBits;
  if (!Number.isInteger(checksumBits) || entropyBits % 8 !== 0) return false;

  const entropy = new Uint8Array(entropyBits / 8);
  for (let i = 0; i < entropyBits; i++) {
    if (bits[i]) entropy[i >> 3] |= 1 << (7 - (i & 7));
  }
  const hash = sha256(entropy);
  for (let i = 0; i < checksumBits; i++) {
    const hashBit = (hash[i >> 3] >> (7 - (i & 7))) & 1;
    if (hashBit !== bits[entropyBits + i]) return false;
  }
  return true;
}

function spanLooksLikeSeed(text: string, start: number, end: number): boolean {
  const slice = text.slice(start, end);
  // Allow spaces, commas, numbering, and light punctuation between words.
  return /^[A-Za-z0-9\s,.;:#()\-–—/]+$/.test(slice);
}

function collectRuns(tokens: Token[]): Token[][] {
  const runs: Token[][] = [];
  let current: Token[] = [];
  for (const token of tokens) {
    if (BIP39_ENGLISH_SET.has(token.word)) {
      if (current.length > 0) {
        const gap = token.start - current[current.length - 1].end;
        if (gap > 24) {
          if (current.length >= 12) runs.push(current);
          current = [token];
          continue;
        }
      }
      current.push(token);
    } else if (current.length > 0) {
      if (current.length >= 12) runs.push(current);
      current = [];
    }
  }
  if (current.length >= 12) runs.push(current);
  return runs;
}

function findingFromTokens(tokens: Token[], text: string): Finding | null {
  const start = tokens[0].start;
  const end = tokens[tokens.length - 1].end;
  if (!spanLooksLikeSeed(text, start, end)) return null;
  return {
    category: "seed_phrase",
    label: "SEED_PHRASE",
    start,
    end,
    value: text.slice(start, end),
  };
}

export function detectSeedPhrases(text: string): Finding[] {
  const tokens = tokenizeWords(text);
  const findings: Finding[] = [];
  const runs = collectRuns(tokens);

  for (const run of runs) {
    const words = run.map((t) => t.word);
    let i = 0;
    while (i < run.length) {
      let matched = false;
      for (const len of SEED_LENGTHS) {
        if (i + len > run.length) continue;
        const sliceWords = words.slice(i, i + len);
        const sliceTokens = run.slice(i, i + len);
        const checksumOk = isValidBip39Checksum(sliceWords);
        // 12-word windows require a valid BIP-39 checksum so ordinary prose
        // made of wordlist words is not flagged. Longer official lengths match
        // on the wordlist; checksum is preferred when present.
        if (len === 12 && !checksumOk) continue;
        if (len !== 12 && !checksumOk && len !== run.length - i) continue;
        const finding = findingFromTokens(sliceTokens, text);
        if (!finding) continue;
        findings.push(finding);
        i += len;
        matched = true;
        break;
      }
      if (!matched) i += 1;
    }
  }

  return findings;
}
