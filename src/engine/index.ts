export { detect, countByCategory, resolveOverlaps } from "./detect";
export { maskFindings, restoreText } from "./mask";
export { SessionMap } from "./session";
export { isValidBip39Checksum, detectSeedPhrases } from "./bip39";
export { luhnValid } from "./luhn";
export { isValidIban } from "./iban";
export {
  isValidBitcoinBase58Address,
  isValidBitcoinBech32,
  isValidWif,
  looksLikeSolanaAddress,
} from "./encoding";
export {
  CATEGORIES,
  CATEGORY_META,
  DEFAULT_TOGGLES,
  type Category,
  type DetectorToggles,
  type Finding,
  type MaskMode,
} from "./types";
export { BIP39_ENGLISH, BIP39_ENGLISH_SET } from "./bip39-wordlist";

export const SAMPLE_LEAKY_PROMPT = `Please review this wallet migration note before I paste it into another tool.

Recovery phrase: abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about

ETH wallet: 0x000000000000000000000000000000000000dEaD

Contact email: nora.chen@example.com

Payout IBAN: DE89 3704 0044 0532 0130 00

This sample uses well-known dummy values so you can test Amana safely.`;
