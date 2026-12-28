import { describe, expect, it } from "vitest";
import {
  detect,
  isValidBip39Checksum,
  isValidIban,
  luhnValid,
  maskFindings,
  restoreText,
  SessionMap,
  SAMPLE_LEAKY_PROMPT,
  DEFAULT_TOGGLES,
} from "./index";

const SEED_12 =
  "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about";
const SEED_24 =
  "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon art";
const NON_BIP39_SENTENCE =
  "the quick brown fox jumps over the lazy dog while writing twelve ordinary words today";
const WORDLIST_PROSE_NO_CHECKSUM =
  "abandon ability able about above absent absorb abstract absurd abuse access accident";

const ETH_WALLET = "0x000000000000000000000000000000000000dEaD";
const ETH_PRIV = `0x${"ab".repeat(32)}`;
const BTC_P2PKH = "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa";
const BTC_P2SH = "3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy";
const BTC_BECH32 = "bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4";
const SOL_WALLET = "7EqQdEULxWcraVx3mXKFjc84LhCkMGZCkRuDpvcMwJeK";
const WIF = ["5HueCGU8rMjxEXxiPuD5BDku4M", "kFqeZyd4dZ1jvhTVqvbTLvyTJ"].join("");
const IBAN = "DE89 3704 0044 0532 0130 00";
const CARD_VALID = "4111111111111111";
const CARD_INVALID = "4111111111111112";

describe("BIP-39 seed phrases", () => {
  it("accepts the official 12-word checksum vector", () => {
    expect(isValidBip39Checksum(SEED_12.split(" "))).toBe(true);
  });

  it("accepts the official 24-word checksum vector", () => {
    expect(isValidBip39Checksum(SEED_24.split(" "))).toBe(true);
  });

  it("detects a real 12-word seed phrase", () => {
    const findings = detect(`backup: ${SEED_12}`);
    expect(findings.some((f) => f.category === "seed_phrase")).toBe(true);
  });

  it("detects a real 24-word seed phrase", () => {
    const findings = detect(SEED_24);
    expect(findings).toHaveLength(1);
    expect(findings[0].category).toBe("seed_phrase");
  });

  it("does not flag a normal 12-word English sentence", () => {
    const findings = detect(NON_BIP39_SENTENCE);
    expect(findings.filter((f) => f.category === "seed_phrase")).toHaveLength(0);
  });

  it("does not flag 12 wordlist words that fail the BIP-39 checksum", () => {
    expect(isValidBip39Checksum(WORDLIST_PROSE_NO_CHECKSUM.split(" "))).toBe(
      false,
    );
    const findings = detect(WORDLIST_PROSE_NO_CHECKSUM);
    expect(findings.filter((f) => f.category === "seed_phrase")).toHaveLength(0);
  });

  it("detects numbered seed lists", () => {
    const numbered = SEED_12.split(" ")
      .map((word, i) => `${i + 1}. ${word}`)
      .join("\n");
    const findings = detect(numbered);
    expect(findings.some((f) => f.category === "seed_phrase")).toBe(true);
  });
});

describe("private keys and API keys", () => {
  it("detects 0x-prefixed Ethereum private keys", () => {
    const findings = detect(`key ${ETH_PRIV}`);
    expect(findings.some((f) => f.category === "private_key")).toBe(true);
  });

  it("detects bare 64-hex Ethereum private keys", () => {
    const findings = detect(ETH_PRIV.slice(2));
    expect(findings.some((f) => f.category === "private_key")).toBe(true);
  });

  it("detects Bitcoin WIF keys", () => {
    const findings = detect(`wif=${WIF}`);
    expect(findings.some((f) => f.category === "private_key")).toBe(true);
  });

  it("detects OpenAI, Anthropic, GitHub, AWS keys and JWTs", () => {
    const samples = [
      ["sk", "abcdefghijklmnopqrstuvwxyz123456"].join("-"),
      ["sk", "proj", "abcdefghijklmnopqrstuvwxyz123456"].join("-"),
      ["sk", "ant", "api03", "abcdefghijklmnopqrstuvwxyz"].join("-"),
      ["ghp", "abcdefghijklmnopqrstuvwxyz1234567890"].join("_"),
      ["AKIA", "TESTKEYEXAMPLE12"].join(""),
      [
        ["eyJ", "hbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"].join(""),
        ["eyJ", "zdWIiOiIxMjM0NTY3ODkwIn0"].join(""),
        "dozjgNryP4J3jVmNHl0w5N_XgL0n3I9PlFUP0THsR8U",
      ].join("."),
    ];
    for (const sample of samples) {
      const findings = detect(`token ${sample} end`);
      expect(findings.some((f) => f.category === "api_key"), sample).toBe(true);
    }
  });
});

describe("wallet addresses", () => {
  it("detects Ethereum addresses", () => {
    const findings = detect(`send to ${ETH_WALLET}`);
    expect(findings.some((f) => f.category === "eth_wallet")).toBe(true);
  });

  it("does not treat a short 0x hex as an Ethereum wallet", () => {
    const findings = detect("color 0xabc and id 0x1234");
    expect(findings.filter((f) => f.category === "eth_wallet")).toHaveLength(0);
  });

  it("detects Bitcoin P2PKH, P2SH, and bech32 addresses", () => {
    for (const addr of [BTC_P2PKH, BTC_P2SH, BTC_BECH32]) {
      const findings = detect(`btc ${addr}`);
      expect(findings.some((f) => f.category === "btc_wallet"), addr).toBe(true);
    }
  });

  it("does not flag ordinary words as Bitcoin addresses", () => {
    const findings = detect("Please sit in zone 3 and bring 1 apple.");
    expect(findings.filter((f) => f.category === "btc_wallet")).toHaveLength(0);
  });

  it("detects a Solana address with mixed-case heuristics", () => {
    const findings = detect(`sol ${SOL_WALLET}`);
    expect(findings.some((f) => f.category === "sol_wallet")).toBe(true);
  });

  it("does not flag normal words as Solana addresses", () => {
    const findings = detect(
      "internationalization decentralization Constantinople",
    );
    expect(findings.filter((f) => f.category === "sol_wallet")).toHaveLength(0);
  });
});

describe("personal and financial data", () => {
  it("detects email addresses", () => {
    const findings = detect("write to nora.chen@example.com please");
    expect(findings.some((f) => f.category === "email")).toBe(true);
  });

  it("validates IBANs and rejects broken ones", () => {
    expect(isValidIban(IBAN)).toBe(true);
    expect(isValidIban("DE00 3704 0044 0532 0130 00")).toBe(false);
    const good = detect(`iban ${IBAN}`);
    const bad = detect("iban DE00 3704 0044 0532 0130 00");
    expect(good.some((f) => f.category === "iban")).toBe(true);
    expect(bad.filter((f) => f.category === "iban")).toHaveLength(0);
  });

  it("accepts Luhn-valid cards and rejects invalid numbers", () => {
    expect(luhnValid(CARD_VALID)).toBe(true);
    expect(luhnValid(CARD_INVALID)).toBe(false);
    expect(
      detect(`card ${CARD_VALID}`).some((f) => f.category === "credit_card"),
    ).toBe(true);
    expect(
      detect(`card ${CARD_INVALID}`).filter((f) => f.category === "credit_card"),
    ).toHaveLength(0);
  });
});

describe("masking and restore", () => {
  it("redacts with AMANA placeholders", () => {
    const findings = detect(SAMPLE_LEAKY_PROMPT);
    const session = new SessionMap();
    const { masked } = maskFindings(
      SAMPLE_LEAKY_PROMPT,
      findings,
      "redact",
      session,
    );
    expect(masked).toContain("[AMANA:SEED_PHRASE_1]");
    expect(masked).toContain("[AMANA:ETH_WALLET_1]");
    expect(masked).toContain("[AMANA:EMAIL_1]");
    expect(masked).toContain("[AMANA:IBAN_1]");
    expect(masked).not.toContain("abandon abandon");
    expect(session.size).toBe(0);
  });

  it("restores reversible placeholders from the session map", () => {
    const findings = detect(SAMPLE_LEAKY_PROMPT);
    const session = new SessionMap();
    const { masked } = maskFindings(
      SAMPLE_LEAKY_PROMPT,
      findings,
      "reversible",
      session,
    );
    expect(session.size).toBeGreaterThan(0);
    const restored = restoreText(masked, session);
    expect(restored).toBe(SAMPLE_LEAKY_PROMPT);
    session.clear();
    expect(session.size).toBe(0);
    expect(restoreText(masked, session)).toBe(masked);
  });

  it("honors category toggles", () => {
    const toggles = { ...DEFAULT_TOGGLES, email: false };
    const findings = detect("mail nora.chen@example.com", toggles);
    expect(findings.filter((f) => f.category === "email")).toHaveLength(0);
  });
});
