"use client";

import { motion } from "framer-motion";
import { formatTimestamp, shortenAddress } from "@/lib/utils";
import { NFTCardData } from "@/types";

interface GallerySectionProps {
  sent: NFTCardData[];
  received: NFTCardData[];
}

function NFTCard({ item }: { item: NFTCardData }) {
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
    >
      <img
        src={item.image}
        alt={item.name}
        className="h-44 w-full object-cover"
      />
      <div className="space-y-2 p-4">
        <h4 className="line-clamp-1 text-sm font-semibold text-white">
          {item.name}
        </h4>
        <p className="line-clamp-2 text-xs text-slate-300">
          {item.description || item.subject}
        </p>
        <p className="text-[11px] text-cyan-200">
          From: {shortenAddress(item.sender)}
        </p>
        <p className="text-[11px] text-violet-200">
          To: {shortenAddress(item.receiver)}
        </p>
        <p className="text-[11px] text-slate-400">
          {formatTimestamp(item.timestamp)}
        </p>
      </div>
    </motion.article>
  );
}

export function GallerySection({ sent, received }: GallerySectionProps) {
  return (
    <section className="mx-auto mt-14 w-full max-w-7xl px-6 md:px-12">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="text-2xl font-bold text-white">Sent NFTs</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {sent.length ? (
              sent.map((item) => (
                <NFTCard key={`s-${item.tokenId}`} item={item} />
              ))
            ) : (
              <EmptyState text="No sent NFT mails yet" />
            )}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white">Received NFTs</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {received.length ? (
              received.map((item) => (
                <NFTCard key={`r-${item.tokenId}`} item={item} />
              ))
            ) : (
              <EmptyState text="No received NFT mails yet" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-6 text-sm text-slate-400">
      {text}
    </div>
  );
}
