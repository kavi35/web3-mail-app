"use client";

import { DOCS_URL, GITHUB_URL, TWITTER_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-7 text-sm text-slate-300 md:px-12">
        <p>NFT Mail · Send Images as On-Chain NFTs</p>
        <div className="flex items-center gap-4">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-300"
          >
            GitHub
          </a>
          <a
            href={TWITTER_URL}
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-300"
          >
            Twitter
          </a>
          <a
            href={DOCS_URL}
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-300"
          >
            Documentation
          </a>
        </div>
      </div>
    </footer>
  );
}
