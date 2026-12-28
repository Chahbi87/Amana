export const CATEGORIES = [
  "seed_phrase",
  "private_key",
  "api_key",
  "eth_wallet",
  "btc_wallet",
  "sol_wallet",
  "email",
  "iban",
  "credit_card",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type MaskMode = "redact" | "reversible";

export interface DetectorToggles {
  seed_phrase: boolean;
  private_key: boolean;
  api_key: boolean;
  eth_wallet: boolean;
  btc_wallet: boolean;
  sol_wallet: boolean;
  email: boolean;
  iban: boolean;
  credit_card: boolean;
}

export interface Finding {
  category: Category;
  label: string;
  start: number;
  end: number;
  value: string;
}

export interface CategoryMeta {
  id: Category;
  label: string;
  short: string;
  placeholder: string;
}

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  seed_phrase: {
    id: "seed_phrase",
    label: "Seed phrases",
    short: "Seeds",
    placeholder: "SEED_PHRASE",
  },
  private_key: {
    id: "private_key",
    label: "Private keys",
    short: "Privkeys",
    placeholder: "PRIVATE_KEY",
  },
  api_key: {
    id: "api_key",
    label: "API keys",
    short: "API keys",
    placeholder: "API_KEY",
  },
  eth_wallet: {
    id: "eth_wallet",
    label: "Ethereum wallets",
    short: "ETH",
    placeholder: "ETH_WALLET",
  },
  btc_wallet: {
    id: "btc_wallet",
    label: "Bitcoin wallets",
    short: "BTC",
    placeholder: "BTC_WALLET",
  },
  sol_wallet: {
    id: "sol_wallet",
    label: "Solana wallets",
    short: "SOL",
    placeholder: "SOL_WALLET",
  },
  email: {
    id: "email",
    label: "Email addresses",
    short: "Email",
    placeholder: "EMAIL",
  },
  iban: {
    id: "iban",
    label: "IBANs",
    short: "IBAN",
    placeholder: "IBAN",
  },
  credit_card: {
    id: "credit_card",
    label: "Credit cards",
    short: "Cards",
    placeholder: "CREDIT_CARD",
  },
};

export const DEFAULT_TOGGLES: DetectorToggles = {
  seed_phrase: true,
  private_key: true,
  api_key: true,
  eth_wallet: true,
  btc_wallet: true,
  sol_wallet: true,
  email: true,
  iban: true,
  credit_card: true,
};

export const CATEGORY_PRIORITY: Record<Category, number> = {
  seed_phrase: 100,
  private_key: 90,
  api_key: 85,
  eth_wallet: 80,
  btc_wallet: 80,
  sol_wallet: 70,
  credit_card: 60,
  iban: 55,
  email: 50,
};
