"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#04050e]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(12,177,255,0.15),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(129,84,255,0.15),transparent_35%),radial-gradient(circle_at_50%_80%,rgba(7,111,255,0.2),transparent_40%)]" />

      <motion.div
        className="absolute -top-28 left-16 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]"
        animate={{ x: [0, 80, -40, 0], y: [0, 120, 40, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute right-16 top-1/3 h-[28rem] w-[28rem] rounded-full bg-violet-500/20 blur-[130px]"
        animate={{ x: [0, -120, 20, 0], y: [0, -80, 30, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:44px_44px]" />
    </div>
  );
}
