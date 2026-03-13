"use client";

import { formatTimestamp, shortenAddress } from "@/lib/utils";
import { BLOCK_EXPLORER_BASE } from "@/lib/constants";

export interface LiveTxItem {
  tokenId: number;
  txHash: string;
  sender: string;
  receiver: string;
  timestamp: number;
}

interface LiveTransactionsSectionProps {
  items: LiveTxItem[];
}

export function LiveTransactionsSection({
  items,
}: LiveTransactionsSectionProps) {
  return (
    <section className="mx-auto mt-16 w-full max-w-7xl px-6 pb-20 md:px-12">
      <h3 className="text-3xl font-bold text-white">Live Transactions</h3>
      <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
        {items.length ? (
          <ul className="divide-y divide-white/10">
            {items.map((tx) => (
              <li
                key={tx.txHash}
                className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm"
              >
                <div className="space-y-1">
                  <p className="text-white">Token #{tx.tokenId}</p>
                  <p className="text-xs text-slate-300">
                    {shortenAddress(tx.sender)} → {shortenAddress(tx.receiver)}
                  </p>
                  <p className="text-xs text-slate-400">
                    {formatTimestamp(tx.timestamp)}
                  </p>
                </div>
                <a
                  className="text-xs text-cyan-300 underline-offset-4 hover:underline"
                  target="_blank"
                  rel="noreferrer"
                  href={`${BLOCK_EXPLORER_BASE}/tx/${tx.txHash}`}
                >
                  View on BaseScan
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="p-5 text-sm text-slate-400">No transfers loaded yet</p>
        )}
      </div>
    </section>
  );
}
