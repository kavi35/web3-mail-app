"use client";

import { useCallback, useEffect, useState } from "react";
import { BrowserProvider } from "ethers";
import {
  TARGET_CHAIN_ID,
  TARGET_CHAIN_PARAMS,
  BLOCK_EXPLORER_BASE,
} from "@/lib/constants";
import { shortenAddress } from "@/lib/utils";

interface EthereumProvider {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  on: (event: string, cb: (...args: unknown[]) => void) => void;
  removeListener: (event: string, cb: (...args: unknown[]) => void) => void;
}

function getEthereum() {
  return (window as Window & { ethereum?: EthereumProvider }).ethereum;
}

export function useWallet() {
  const [address, setAddress] = useState("");
  const [chainId, setChainId] = useState<number | null>(null);
  const [connecting, setConnecting] = useState(false);

  const isConnected = Boolean(address);
  const isCorrectNetwork = chainId === TARGET_CHAIN_ID;

  const ensureTargetNetwork = useCallback(async () => {
    const ethereum = getEthereum();
    if (!ethereum) throw new Error("MetaMask is not installed");

    try {
      await ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: TARGET_CHAIN_PARAMS.chainId }],
      });
    } catch {
      await ethereum.request({
        method: "wallet_addEthereumChain",
        params: [TARGET_CHAIN_PARAMS],
      });
    }
  }, []);

  const refreshWalletState = useCallback(async () => {
    const ethereum = getEthereum();
    if (!ethereum) return;

    const provider = new BrowserProvider(ethereum as never);
    const network = await provider.getNetwork();
    setChainId(Number(network.chainId));

    const accounts = (await ethereum.request({
      method: "eth_accounts",
    })) as string[];

    setAddress(accounts?.[0] || "");
  }, []);

  const connectWallet = useCallback(async () => {
    const ethereum = getEthereum();
    if (!ethereum) throw new Error("Please install MetaMask");

    setConnecting(true);
    try {
      await ensureTargetNetwork();
      const accounts = (await ethereum.request({
        method: "eth_requestAccounts",
      })) as string[];
      setAddress(accounts[0] || "");

      const provider = new BrowserProvider(ethereum as never);
      const network = await provider.getNetwork();
      setChainId(Number(network.chainId));
    } finally {
      setConnecting(false);
    }
  }, [ensureTargetNetwork]);

  useEffect(() => {
    refreshWalletState();

    const ethereum = getEthereum();
    if (!ethereum) return;

    const handleAccountsChanged = (accounts: unknown) => {
      const walletAccounts = accounts as string[];
      setAddress(walletAccounts?.[0] || "");
    };

    const handleChainChanged = (chainHex: unknown) => {
      const hex = chainHex as string;
      setChainId(parseInt(hex, 16));
    };

    ethereum.on("accountsChanged", handleAccountsChanged);
    ethereum.on("chainChanged", handleChainChanged);

    return () => {
      ethereum.removeListener("accountsChanged", handleAccountsChanged);
      ethereum.removeListener("chainChanged", handleChainChanged);
    };
  }, [refreshWalletState]);

  return {
    address,
    shortAddress: shortenAddress(address),
    chainId,
    isConnected,
    isCorrectNetwork,
    connecting,
    connectWallet,
    explorerBase: BLOCK_EXPLORER_BASE,
  };
}
