"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useRobot } from "./RobotContext";

const TIPS = [
  "Check out AgriConnect — built for real farmers 🌾",
  "SmritiCare is live — try the diagnosis form!",
  "Need my resume? Hit the button up top ↑",
  "I know Python, TensorFlow & a bit of magic ✨",
  "Say hi anytime via the Contact section ↓",
  "Beep boop. Scroll down, there's more.",
];

export default function RobotCompanion() {
  const botRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [tip, setTip] = useState(TIPS[0]);
  const { hoverMessage } = useRobot();

  // raw pupil offset, spring-smoothed for a subtle organic lag
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const pupilX = useSpring(px, { stiffness: 150, damping: 15 });
  const pupilY = useSpring(py, { stiffness: 150, damping: 15 });

  // project hover takes over the speech bubble immediately; clears when unhovered
  useEffect(() => {
    if (hoverMessage) {
      setTip(hoverMessage);
      setSpeaking(true);
    } else {
      setSpeaking(false);
    }
  }, [hoverMessage]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced) return;

    const onMove = (e: MouseEvent) => {
      const el = botRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxShift = 2.6; // pixels the pupil can move within the eye
      px.set((dx / dist) * Math.min(maxShift, dist / 40));
      py.set((dy / dist) * Math.min(maxShift, dist / 40));
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [px, py]);

  useEffect(() => {
    if (reducedMotion) return;
    const scheduleBlink = () => {
      const delay = 2500 + Math.random() * 3500;
      return setTimeout(() => {
        setBlinking(true);
        setTimeout(() => setBlinking(false), 160);
        timer = scheduleBlink();
      }, delay);
    };
    let timer = scheduleBlink();
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  const handleClick = () => {
    setTip(TIPS[Math.floor(Math.random() * TIPS.length)]);
    setSpeaking(true);
    window.clearTimeout((handleClick as any)._t);
    (handleClick as any)._t = window.setTimeout(() => setSpeaking(false), 4000);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 select-none">
      <AnimatePresence>
        {speaking && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="glass-card px-4 py-2.5 max-w-[220px] font-body text-xs text-white/85 shadow-glow"
          >
            {tip}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        ref={botRef}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        aria-label="AI companion — click for a tip"
        onKeyDown={(e) => e.key === "Enter" && handleClick()}
        animate={reducedMotion ? undefined : { y: [0, -7, 0], scale: [1, 1.035, 1] }}
        transition={reducedMotion ? undefined : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="cursor-pointer w-16 h-16 sm:w-[72px] sm:h-[72px]"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_18px_rgba(139,92,246,0.35)]">
          <defs>
            <linearGradient id="botGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>

          {/* antenna */}
          <motion.line
            x1="50" y1="14" x2="50" y2="4"
            stroke="url(#botGrad)" strokeWidth="3" strokeLinecap="round"
          />
          <motion.circle
            cx="50" cy="4" r="3.5" fill="#22D3EE"
            animate={reducedMotion ? undefined : { opacity: [0.5, 1, 0.5] }}
            transition={reducedMotion ? undefined : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* head */}
          <rect x="12" y="14" width="76" height="66" rx="22" fill="#0A0620" stroke="url(#botGrad)" strokeWidth="2.5" />

          {/* eyes (sclera) */}
          <circle cx="36" cy="47" r="12" fill="#12082E" />
          <circle cx="64" cy="47" r="12" fill="#12082E" />

          {/* pupils — follow cursor, blink by squashing scaleY */}
          <motion.circle
            cx="36" cy="47" r="5.5" fill="#22D3EE"
            style={{ x: pupilX, y: pupilY }}
            animate={{ scaleY: blinking ? 0.1 : 1 }}
            transition={{ duration: 0.1 }}
          />
          <motion.circle
            cx="64" cy="47" r="5.5" fill="#22D3EE"
            style={{ x: pupilX, y: pupilY }}
            animate={{ scaleY: blinking ? 0.1 : 1 }}
            transition={{ duration: 0.1 }}
          />

          {/* mouth — pulses while speaking */}
          <motion.rect
            x="38" y="66" width="24" height="4" rx="2"
            fill="url(#botGrad)"
            animate={
              speaking
                ? { scaleX: [1, 0.6, 1, 0.7, 1], opacity: [1, 0.7, 1, 0.7, 1] }
                : { scaleX: 1, opacity: 0.8 }
            }
            transition={speaking ? { duration: 0.6, repeat: Infinity } : { duration: 0.3 }}
            style={{ originX: 0.5, originY: 0.5 }}
          />
        </svg>
      </motion.div>
    </div>
  );
}
