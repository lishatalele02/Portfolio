"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TrafficLights from "./TrafficLights";

const BOOT_LINES = [
  "[boot] Initializing LISHA_OS v1.0 ...",
  "[ok] Loading neural interface ...",
  "[ok] Mounting /projects ...",
  "[ok] Mounting /skills ...",
  "[ok] Starting companion daemon ...",
  "[ready] Welcome.",
];

export default function BootScreen() {
  const [visible, setVisible] = useState(true);
  const [lineCount, setLineCount] = useState(0);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setSkip(true);
      setVisible(false);
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      i++;
      setLineCount(i);
      if (i >= BOOT_LINES.length) {
        clearInterval(interval);
        setTimeout(() => setVisible(false), 450);
      }
    }, 260);
    return () => clearInterval(interval);
  }, []);

  if (skip) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] bg-base flex items-center justify-center px-6 cursor-pointer"
        >
          <div className="w-full max-w-md">
            <div className="rounded-lg border border-border overflow-hidden os-window-shadow">
              <div className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-b from-white/[0.07] to-white/[0.02] border-b border-border">
                <TrafficLights />
                <span className="font-mono text-[10px] text-white/40 ml-2">
                  boot.sh
                </span>
              </div>
              <div className="p-5 font-mono text-xs sm:text-sm text-cyan/90 space-y-1.5 min-h-[160px]">
                {BOOT_LINES.slice(0, lineCount).map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {line}
                  </motion.p>
                ))}
                <div className="mt-4 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-grad-primary"
                    animate={{ width: `${(lineCount / BOOT_LINES.length) * 100}%` }}
                    transition={{ duration: 0.25 }}
                  />
                </div>
              </div>
            </div>
            <p className="text-center font-mono text-[10px] text-white/25 mt-3">
              click to skip
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
