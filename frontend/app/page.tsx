"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { EventLog } from "ethers";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { HeroSection } from "@/components/HeroSection";
import { UploadSection } from "@/components/UploadSection";
import { GallerySection } from "@/components/GallerySection";
import { DescriptionSection } from "@/components/DescriptionSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import {
  LiveTransactionsSection,
  LiveTxItem,
} from "@/components/LiveTransactionsSection";
import { Footer } from "@/components/Footer";
import { useWallet } from "@/hooks/useWallet";
import { getPublicProvider, getReadContract } from "@/lib/contract";
import { CONTRACT_ADDRESS } from "@/lib/constants";
import { NFTCardData } from "@/types";
import { toHttpGatewayUri } from "@/lib/utils";

type MailTuple = [bigint, string, string, string, bigint, string];

export default function Home() {
  const {
    address,
    shortAddress,
    connectWallet,
    connecting,
    isConnected,
    isCorrectNetwork,
  } = useWallet();

  const [sent, setSent] = useState<NFTCardData[]>([]);
  const [received, setReceived] = useState<NFTCardData[]>([]);
  const [liveTx, setLiveTx] = useState<LiveTxItem[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(false);

  const canSend = useMemo(() => {
    return isConnected && isCorrectNetwork && Boolean(CONTRACT_ADDRESS);
  }, [isConnected, isCorrectNetwork]);

  const readMetadata = useCallback(async (uri: string) => {
    const metadataUrl = toHttpGatewayUri(uri, "https://gateway.pinata.cloud");
    const metadataRes = await fetch(metadataUrl);
    if (!metadataRes.ok) throw new Error("Metadata fetch failed");
    const metadata = await metadataRes.json();

    return {
      image: toHttpGatewayUri(metadata.image, "https://gateway.pinata.cloud"),
      name: metadata.name || "NFT Mail",
      description: metadata.description || "",
    };
  }, []);

  const loadWalletMailData = useCallback(async () => {
    if (!address || !CONTRACT_ADDRESS) return;
    const contract = getReadContract();
    if (!contract) return;

    setLoadingGallery(true);
    try {
      const sentIds: bigint[] = await contract.getSentMails(address);
      const receivedIds: bigint[] = await contract.getReceivedMails(address);

      const toCardData = async (tokenIdBig: bigint) => {
        const row = (await contract.getMailMessage(tokenIdBig)) as MailTuple;
        const tokenId = Number(row[0]);
        const sender = row[1];
        const receiver = row[2];
        const metadataURI = row[3];
        const timestamp = Number(row[4]);
        const subject = row[5];

        const metadata = await readMetadata(metadataURI);

        return {
          tokenId,
          sender,
          receiver,
          metadataURI,
          timestamp,
          subject,
          ...metadata,
        } as NFTCardData;
      };

      const sentData = await Promise.all(
        sentIds
          .slice(-8)
          .reverse()
          .map((id) => toCardData(id)),
      );
      const receivedData = await Promise.all(
        receivedIds
          .slice(-8)
          .reverse()
          .map((id) => toCardData(id)),
      );

      setSent(sentData);
      setReceived(receivedData);
    } catch {
      toast.error("Failed to load gallery");
    } finally {
      setLoadingGallery(false);
    }
  }, [address, readMetadata]);

  const loadLiveTransactions = useCallback(async () => {
    if (!CONTRACT_ADDRESS) return;

    try {
      const contract = getReadContract();
      if (!contract) return;
      const provider = getPublicProvider();
      const latest = await provider.getBlockNumber();
      const from = Math.max(latest - 8000, 0);

      const events = await contract.queryFilter(
        contract.filters.NFTMailSent(),
        from,
        latest,
      );

      const items = events
        .slice(-8)
        .reverse()
        .map((e) => {
          if (!("args" in e)) {
            return {
              tokenId: 0,
              sender: "",
              receiver: "",
              txHash: e.transactionHash,
              timestamp: 0,
            } as LiveTxItem;
          }

          const args = (e as EventLog).args;
          return {
            tokenId: Number(args?.[0] ?? 0),
            sender: String(args?.[1] ?? ""),
            receiver: String(args?.[2] ?? ""),
            txHash: e.transactionHash,
            timestamp: Number(args?.[5] ?? 0),
          } as LiveTxItem;
        });

      setLiveTx(items);
    } catch {
      // No-op to avoid noisy UI during first deploy or empty event sets.
    }
  }, []);

  useEffect(() => {
    loadLiveTransactions();
  }, [loadLiveTransactions]);

  useEffect(() => {
    loadWalletMailData();
  }, [loadWalletMailData]);

  return (
    <div className="min-h-screen text-white">
      <AnimatedBackground />

      <HeroSection
        walletAddress={shortAddress}
        onConnect={connectWallet}
        connecting={connecting}
      />

      <DescriptionSection />

      {!CONTRACT_ADDRESS && (
        <div className="mx-auto mb-6 w-full max-w-7xl px-6 md:px-12">
          <div className="rounded-2xl border border-amber-300/30 bg-amber-400/10 p-4 text-sm text-amber-100">
            Set NEXT_PUBLIC_CONTRACT_ADDRESS in frontend/.env.local after
            deployment.
          </div>
        </div>
      )}

      <UploadSection
        sender={address}
        canSend={canSend}
        onSent={(txHash) => {
          setLiveTx((prev) => [
            {
              tokenId: 0,
              txHash,
              sender: address,
              receiver: "",
              timestamp: Math.floor(Date.now() / 1000),
            },
            ...prev,
          ]);
          loadLiveTransactions();
          loadWalletMailData();
        }}
      />

      <section className="mx-auto mt-8 w-full max-w-7xl px-6 md:px-12">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          {loadingGallery ? "Loading gallery..." : "Your NFT Mailbox"}
        </p>
      </section>

      <GallerySection sent={sent} received={received} />
      <HowItWorksSection />
      <LiveTransactionsSection items={liveTx} />
      <Footer />

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#0b1228",
            color: "#ffffff",
            border: "1px solid rgba(127, 219, 255, 0.3)",
          },
        }}
      />
    </div>
  );
}
