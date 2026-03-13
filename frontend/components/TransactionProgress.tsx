"use client";

import { TxProgressState } from "@/types";
import { BLOCK_EXPLORER_BASE } from "@/lib/constants";

interface TransactionProgressProps {
  state: TxProgressState;
}

const steps = ["uploading", "minting", "confirming", "success"] as const;

export function TransactionProgress({ state }: TransactionProgressProps) {
  if (state.status === "idle") return null;

  const currentIndex = steps.findIndex((s) => s === state.status);

  return (
    <div className="mt-4 rounded-2xl border border-cyan-300/20 bg-white/5 p-4 backdrop-blur-xl">
      <p className="text-sm font-semibold text-cyan-200">{state.message}</p>

      <div className="mt-3 grid grid-cols-4 gap-2">
        {steps.map((step, i) => {
          const done = currentIndex >= i;
          return (
            <div
              key={step}
              className={`h-2 rounded-full ${
                done ? "bg-cyan-300" : "bg-slate-700"
              }`}
            />
          );
        })}
      </div>

      {state.txHash && (
        <a
          href={`${BLOCK_EXPLORER_BASE}/tx/${state.txHash}`}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-block text-xs text-cyan-300 underline-offset-4 hover:underline"
        >
          View transaction on BaseScan
        </a>
      )}
    </div>
  );
}
