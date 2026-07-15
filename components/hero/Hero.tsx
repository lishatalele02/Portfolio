"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, ExternalLink, FileDown } from "lucide-react";
import { profile, heroBadges } from "@/lib/data";
import { useTypewriter } from "@/hooks/useTypewriter";
import NeuralBackground from "./NeuralBackground";
import StatsBar from "./StatsBar";
import TechChips from "./TechChips";
import Magnetic from "@/components/ui/Magnetic";
import ResumeCounter from "./ResumeCounter";

export default function Hero() {
  const typed = useTypewriter(profile.titles);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-16"
    >
      <NeuralBackground />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left: copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="font-mono text-sm text-cyan mb-3">Hello, I&apos;m</p>
          <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-white leading-[1.05]">
            {profile.name}
          </h1>

          <p className="font-mono text-lg sm:text-xl text-white/70 mt-4 h-8">
            {typed}
            <span className="animate-pulse text-cyan">|</span>
          </p>

          <p className="font-body text-white/60 mt-5 max-w-md leading-relaxed">
            {profile.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <Magnetic>
              <a
                href={profile.resumeUrl}
                onClick={() => {
                  fetch("/api/resume-count", { method: "POST" }).catch(() => {});
                }}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium bg-grad-primary text-white shadow-glow hover:opacity-90 transition-opacity"
              >
                <FileDown size={16} /> Resume
              </a>
            </Magnetic>
            <a
              href={profile.social.github}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium border border-border text-white/80 hover:text-white hover:border-cyan/50 transition-colors"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href={profile.social.linkedin}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium border border-border text-white/80 hover:text-white hover:border-cyan/50 transition-colors"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href={profile.social.smritiCare}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium border border-border text-white/80 hover:text-white hover:border-cyan/50 transition-colors"
            >
              <ExternalLink size={16} /> SmritiCare
            </a>
          </div>

          <ResumeCounter />

          <StatsBar />
          <TechChips />
        </motion.div>

        {/* Right: photo in "AI Core" */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto">
            {/* Rotating ring */}
            <div
              className="absolute -inset-4 rounded-full border border-purple/30 animate-[spin_20s_linear_infinite]"
              aria-hidden="true"
            />
            <div
              className="absolute -inset-8 rounded-full border border-cyan/20 animate-[spin_30s_linear_infinite_reverse]"
              aria-hidden="true"
            />

            {/* Photo */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/10 shadow-glow bg-panel">
              <Image
                src={profile.photoUrl}
                alt={profile.name}
                fill
                sizes="(max-width: 640px) 256px, 320px"
                className="object-cover"
                priority
              />
            </div>

            {/* Floating badges */}
            {heroBadges.map((badge, i) => (
              <motion.span
                key={badge}
                initial={{ opacity: 0, y: 8 }}
                animate={{
                  opacity: 1,
                  y: [0, -8, 0],
                }}
                transition={{
                  opacity: { delay: 0.6 + i * 0.15, duration: 0.5 },
                  y: {
                    delay: 1 + i * 0.15,
                    duration: 3 + i * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="absolute font-mono text-[10px] px-3 py-1.5 rounded-full glass-card whitespace-nowrap"
                style={{
                  top: `${[8, 45, 82][i]}%`,
                  left: i % 2 === 0 ? "-10%" : undefined,
                  right: i % 2 !== 0 ? "-10%" : undefined,
                }}
              >
                {badge}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
