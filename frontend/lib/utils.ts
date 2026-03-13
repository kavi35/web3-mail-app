import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function shortenAddress(address: string, head = 6, tail = 4) {
  if (!address) return "";
  if (address.length <= head + tail) return address;
  return `${address.slice(0, head)}...${address.slice(-tail)}`;
}

export function toHttpGatewayUri(uri: string, gateway: string) {
  if (!uri) return uri;
  if (uri.startsWith("ipfs://")) {
    const hash = uri.replace("ipfs://", "");
    return `${gateway.replace(/\/$/, "")}/ipfs/${hash}`;
  }
  return uri;
}

export function formatTimestamp(ts: number) {
  if (!ts) return "-";
  return new Date(ts * 1000).toLocaleString();
}
