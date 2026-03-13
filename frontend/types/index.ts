export type ChainMode = "base-sepolia" | "base-mainnet";

export interface WalletState {
  address: string;
  chainId: number | null;
  isConnected: boolean;
}

export interface PinataUploadResult {
  ipfsHash: string;
  ipfsUrl: string;
  gatewayUrl: string;
}

export interface MailNFTMetadata {
  name: string;
  description: string;
  image: string;
  attributes?: Array<{
    trait_type: string;
    value: string;
  }>;
}

export interface MailMessage {
  tokenId: number;
  sender: string;
  receiver: string;
  metadataURI: string;
  timestamp: number;
  subject: string;
}

export interface NFTCardData extends MailMessage {
  image: string;
  name: string;
  description: string;
}

export interface TxProgressState {
  status: "idle" | "uploading" | "minting" | "confirming" | "success" | "error";
  message: string;
  txHash?: string;
}
