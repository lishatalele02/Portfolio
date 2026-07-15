"use client";

import { motion } from "framer-motion";

export default function HolographicOrb({ size = 110 }: { size?: number }) {
  return (
    <div
      className="relative pointer-events-none select-none hidden sm:block"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* outer rotating ring — tilted like a saturn ring */}
      <motion.div
        className="absolute rounded-full border border-cyan/30"
        style={{ inset: "-20%", transform: "rotateX(70deg)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute rounded-full border border-purple/25"
        style={{ inset: "-32%", transform: "rotateX(70deg) rotateZ(35deg)" }}
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* floating glowing core with a sweeping scan line */}
      <motion.div
        className="absolute inset-0 rounded-full overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, rgba(34,211,238,0.95), rgba(139,92,246,0.75) 55%, rgba(10,6,32,0.95) 100%)",
          boxShadow:
            "0 0 40px rgba(139,92,246,0.45), 0 0 90px rgba(34,211,238,0.2)",
        }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          className="absolute inset-x-0 h-[2px] bg-white/70"
          animate={{ top: ["-5%", "105%"] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-0 rounded-full" style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0.15), transparent 40%)",
        }} />
      </motion.div>
    </div>
  );
}
