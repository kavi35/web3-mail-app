"use client";

import { motion } from "framer-motion";
import { Wallet } from "lucide-react";

interface HeroSectionProps {
  walletAddress?: string;
  onConnect: () => void;
  connecting: boolean;
}

export function HeroSection({
  walletAddress,
  onConnect,
  connecting,
}: HeroSectionProps) {
  return (
    <section className="relative mx-auto flex min-h-[84vh] w-full max-w-7xl flex-col justify-center px-6 pt-24 pb-14 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <p className="mb-6 inline-flex items-center rounded-full border border-cyan-300/20 bg-cyan-500/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-cyan-200">
          WEB3 NFT MESSAGING
        </p>

        <h1 className="bg-gradient-to-r from-cyan-200 via-white to-violet-200 bg-clip-text text-5xl font-extrabold leading-[1.05] text-transparent md:text-7xl">
          Send Images On-Chain as NFTs
        </h1>

        <p className="mt-6 max-w-2xl text-base text-slate-300 md:text-lg">
          NFT Mail turns your image into a transferable ERC721 message. Upload,
          pin to IPFS, mint, and deliver directly to another wallet on Base.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            onClick={onConnect}
            disabled={connecting}
            className="group inline-flex items-center gap-2 rounded-xl border border-cyan-300/30 bg-gradient-to-r from-cyan-500/30 to-blue-500/20 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:scale-[1.02] hover:border-cyan-300/60"
          >
            <Wallet className="h-4 w-4" />
            {connecting
              ? "Connecting..."
              : walletAddress
              ? walletAddress
              : "Connect Wallet"}
          </button>

          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-300 backdrop-blur-lg">
            Base-native NFT communication layer
          </div>
        </div>
      </motion.div>
    </section>
  );
}
