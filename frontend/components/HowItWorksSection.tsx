"use client";

import { motion } from "framer-motion";

const steps = [
  { title: "Step 1", body: "Upload image" },
  { title: "Step 2", body: "Store on IPFS" },
  { title: "Step 3", body: "Mint NFT" },
  { title: "Step 4", body: "Send to wallet" },
];

export function HowItWorksSection() {
  return (
    <section className="mx-auto mt-16 w-full max-w-7xl px-6 md:px-12">
      <h3 className="text-3xl font-bold text-white">How It Works</h3>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {steps.map((step, idx) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-lg"
          >
            <p className="text-xs font-semibold tracking-widest text-cyan-200">
              {step.title}
            </p>
            <p className="mt-2 text-lg font-medium text-white">{step.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
