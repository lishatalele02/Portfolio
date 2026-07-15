"use client";

import { motion } from "framer-motion";
import { techChips } from "@/lib/data";

export default function TechChips() {
  return (
    <div className="flex flex-wrap gap-3 mt-8">
      {techChips.map((chip, i) => (
        <motion.span
          key={chip}
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.9 + i * 0.06, duration: 0.4, ease: "easeOut" }}
          whileHover={{ scale: 1.06, y: -2 }}
          className="font-body text-xs px-3 py-1.5 rounded-full border border-border bg-panel text-white/80 hover:border-cyan/60 hover:text-white hover:shadow-glow transition-colors cursor-default"
        >
          {chip}
        </motion.span>
      ))}
    </div>
  );
}
