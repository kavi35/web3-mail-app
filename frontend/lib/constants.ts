import { ChainMode } from "@/types";

export const BASE_SEPOLIA_CHAIN_ID = 84532;
export const BASE_MAINNET_CHAIN_ID = 8453;

export const BASE_SEPOLIA_PARAMS = {
  chainId: "0x14a34",
  chainName: "Base Sepolia",
  nativeCurrency: {
    name: "Ethereum",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: ["https://sepolia.base.org"],
  blockExplorerUrls: ["https://sepolia.basescan.org"],
};

export const BASE_MAINNET_PARAMS = {
  chainId: "0x2105",
  chainName: "Base",
  nativeCurrency: {
    name: "Ethereum",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: ["https://mainnet.base.org"],
  blockExplorerUrls: ["https://basescan.org"],
};

export const CHAIN_MODE: ChainMode =
  (process.env.NEXT_PUBLIC_CHAIN_MODE as ChainMode) || "base-sepolia";

export const TARGET_CHAIN_ID =
  CHAIN_MODE === "base-mainnet" ? BASE_MAINNET_CHAIN_ID : BASE_SEPOLIA_CHAIN_ID;

export const TARGET_CHAIN_PARAMS =
  CHAIN_MODE === "base-mainnet" ? BASE_MAINNET_PARAMS : BASE_SEPOLIA_PARAMS;

export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "";

export const RPC_URL =
  process.env.NEXT_PUBLIC_BASE_RPC ||
  (CHAIN_MODE === "base-mainnet"
    ? "https://mainnet.base.org"
    : "https://sepolia.base.org");

export const BLOCK_EXPLORER_BASE =
  CHAIN_MODE === "base-mainnet"
    ? "https://basescan.org"
    : "https://sepolia.basescan.org";

export const GITHUB_URL = "https://github.com";
export const TWITTER_URL = "https://x.com";
export const DOCS_URL = "https://docs.base.org";
