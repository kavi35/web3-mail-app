import { BrowserProvider, Contract, JsonRpcProvider } from "ethers";
import { CONTRACT_ADDRESS, RPC_URL } from "@/lib/constants";

export const nftMailAbi = [
  "event NFTMailSent(uint256 indexed tokenId,address indexed sender,address indexed receiver,string metadataURI,string subject,uint256 timestamp)",
  "function sendNFTMail(address receiver,string metadataURI,string subject) external returns (uint256)",
  "function getReceivedMails(address user) external view returns (uint256[] memory)",
  "function getSentMails(address user) external view returns (uint256[] memory)",
  "function getMailMessage(uint256 tokenId) external view returns ((uint256 tokenId,address sender,address receiver,string metadataURI,uint256 timestamp,string subject))",
  "function tokenURI(uint256 tokenId) external view returns (string)",
  "function totalMails() external view returns (uint256)",
] as const;

export function getPublicProvider() {
  return new JsonRpcProvider(RPC_URL);
}

export function getReadContract() {
  if (!CONTRACT_ADDRESS) return null;
  return new Contract(CONTRACT_ADDRESS, nftMailAbi, getPublicProvider());
}

export async function getWriteContract() {
  if (!CONTRACT_ADDRESS) throw new Error("Missing contract address");
  const ethereum = (window as Window & { ethereum?: unknown }).ethereum;
  if (!ethereum) throw new Error("MetaMask not found");
  const provider = new BrowserProvider(ethereum as never);
  const signer = await provider.getSigner();
  return new Contract(CONTRACT_ADDRESS, nftMailAbi, signer);
}
