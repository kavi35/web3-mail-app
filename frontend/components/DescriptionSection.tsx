"use client";

import { motion } from "framer-motion";
import { ImageIcon, ShieldCheck, Zap, Globe, Lock, Layers } from "lucide-react";

const features = [
  {
    icon: ImageIcon,
    title: "Images as NFTs",
    body: "Any JPEG, PNG, GIF or WebP you upload is pinned to IPFS and wrapped in an ERC-721 token — permanently on-chain, impossible to delete.",
    color: "text-cyan-300",
    border: "border-cyan-300/20",
    glow: "bg-cyan-500/10",
  },
  {
    icon: Zap,
    title: "Instant Delivery",
    body: "The NFT is minted directly to the receiver's wallet in a single transaction. No intermediate escrow, no extra steps.",
    color: "text-violet-300",
    border: "border-violet-300/20",
    glow: "bg-violet-500/10",
  },
  {
    icon: Lock,
    title: "Decentralised Storage",
    body: "Images live on IPFS via Pinata — a global peer-to-peer network with no single point of failure. Your content survives even if our servers go down.",
    color: "text-blue-300",
    border: "border-blue-300/20",
    glow: "bg-blue-500/10",
  },
  {
    icon: ShieldCheck,
    title: "True Ownership",
    body: "Because it's ERC-721, the receiver holds the token in their own wallet. They can keep, trade or burn it — no platform permission required.",
    color: "text-emerald-300",
    border: "border-emerald-300/20",
    glow: "bg-emerald-500/10",
  },
  {
    icon: Globe,
    title: "Built on Base",
    body: "Base is an Ethereum L2 by Coinbase — low fees, fast finality and full EVM compatibility. Ideal for high-frequency NFT transfers.",
    color: "text-orange-300",
    border: "border-orange-300/20",
    glow: "bg-orange-500/10",
  },
  {
    icon: Layers,
    title: "Open & Composable",
    body: "The NFTMail smart contract is verified on BaseScan. Any dApp, marketplace or wallet can read, index or display your NFT mails.",
    color: "text-pink-300",
    border: "border-pink-300/20",
    glow: "bg-pink-500/10",
  },
];

const stats = [
  { label: "Transaction cost", value: "~$0.01" },
  { label: "Storage layer", value: "IPFS" },
  { label: "Token standard", value: "ERC-721" },
  { label: "Network", value: "Base L2" },
];

export function DescriptionSection() {
  return (
    <section className="mx-auto mt-20 w-full max-w-7xl px-6 md:px-12">
      {/* ── Intro copy ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <p className="mb-4 inline-flex items-center rounded-full border border-violet-300/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-violet-200">
          WHAT IS NFT MAIL?
        </p>
        <h2 className="bg-gradient-to-r from-white via-cyan-100 to-violet-200 bg-clip-text text-4xl font-extrabold leading-tight text-transparent md:text-5xl">
          The world&rsquo;s first on-chain image messaging protocol
        </h2>
        <p className="mt-5 text-base leading-relaxed text-slate-300 md:text-lg">
          NFT Mail reimagines digital communication. Instead of sending an image
          through a centralised server that can censor, delete or monetise your
          content, you mint it as an NFT and deliver it trustlessly to any
          Ethereum-compatible wallet address — forever recorded on Base.
        </p>
        <p className="mt-4 text-base leading-relaxed text-slate-400">
          Think of it as email, but the attachment <em>is</em> the message, the
          message is provably yours, and the delivery receipt is a block
          explorer link that never expires.
        </p>
      </motion.div>

      {/* ── Stats strip ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4"
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-lg"
          >
            <p className="text-xl font-bold text-cyan-200">{s.value}</p>
            <p className="mt-1 text-xs text-slate-400">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* ── Feature grid ── */}
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, idx) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.07 }}
            whileHover={{ y: -5, scale: 1.015 }}
            className={`rounded-2xl border ${f.border} ${f.glow} p-6 backdrop-blur-xl`}
          >
            <div
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${f.border} bg-black/30`}
            >
              <f.icon className={`h-5 w-5 ${f.color}`} />
            </div>
            <h3 className="mt-4 text-base font-bold text-white">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {f.body}
            </p>
          </motion.div>
        ))}
      </div>

      {/* ── Use-case banner ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 via-violet-500/10 to-blue-500/10 p-8 backdrop-blur-2xl md:p-12"
      >
        <h3 className="text-2xl font-bold text-white md:text-3xl">
          Why send NFTs instead of ordinary attachments?
        </h3>
        <ul className="mt-6 grid gap-4 text-sm text-slate-300 md:grid-cols-2">
          {[
            "Proof of authorship — the blockchain records who sent what and when.",
            "Censorship resistance — no platform can remove your message.",
            "Transferable memories — NFT art, event tickets, certificates and more.",
            "Verifiable delivery — the receiver's wallet balance proves receipt.",
            "Permanent archive — IPFS ensures the image outlives any website.",
            "Composable identity — build social graphs from on-chain mail history.",
          ].map((point) => (
            <li key={point} className="flex items-start gap-3">
              <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
              {point}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
