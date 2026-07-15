"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Copy, Check, FileDown, Link as LinkIcon, Target } from "lucide-react";
import { research } from "@/lib/data";
import OSWindow from "@/components/ui/OSWindow";

export default function Research() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(research.citation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="research" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-display text-3xl sm:text-4xl font-bold text-white"
        >
          Research
        </motion.h2>
        <p className="font-body text-white/50 mt-2">
          Published, peer-reviewed work — my biggest differentiator.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10"
        >
          <OSWindow title="research.pdf — IJMRSET 2025">
            <div className="grid lg:grid-cols-[280px_1fr] gap-8">
              {/* Paper cover */}
              <div className="relative w-full aspect-[850/1100] rounded-xl overflow-hidden border border-border mx-auto max-w-[280px]">
                <Image
                  src={research.paperImage}
                  alt="Paper cover"
                  fill
                  sizes="280px"
                  className="object-cover"
                />
              </div>

              <div>
                <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-grad-primary text-white inline-block">
                  Published
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-4">
                  {research.title}
                </h3>
                <p className="font-mono text-sm text-cyan mt-1">{research.publication}</p>
                <p className="font-body text-xs text-white/40 mt-2">
                  {research.authors.join(" · ")}
                </p>
                <p className="font-mono text-[11px] text-white/30 mt-0.5">{research.institution}</p>

                <p className="font-body text-white/60 mt-4 leading-relaxed">
                  {research.abstract}
                </p>
                <div className="mt-5 space-y-2">
                  {research.keyFindings.map((f) => (
                    <p key={f} className="font-body text-sm text-white/60 flex gap-2">
                      <span className="text-purple">•</span> {f}
                    </p>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 mt-6">
                  <a
                    href={research.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium bg-grad-primary text-white shadow-glow hover:opacity-90 transition-opacity"
                  >
                    <FileDown size={14} /> Read PDF
                  </a>
                  {research.doi ? (
                    <a
                      href={`https://doi.org/${research.doi}`}
                      className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium border border-border text-white/70 hover:text-white hover:border-cyan/50 transition-colors"
                    >
                      <LinkIcon size={14} /> DOI
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium border border-dashed border-white/20 text-white/40">
                      <LinkIcon size={14} /> DOI — TODO
                    </span>
                  )}
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium border border-border text-white/70 hover:text-white hover:border-cyan/50 transition-colors"
                  >
                    {copied ? <Check size={14} className="text-cyan" /> : <Copy size={14} />}
                    {copied ? "Copied" : "Cite this paper"}
                  </button>
                </div>
              </div>
            </div>

            {/* Architecture diagram + target-metric callout */}
            <div className="grid sm:grid-cols-[1fr_240px] gap-5 mt-8">
              <div>
                <p className="font-mono text-[10px] text-white/40 uppercase tracking-wide mb-2">
                  System Architecture
                </p>
                <div className="relative w-full aspect-[1050/460] rounded-xl overflow-hidden border border-border bg-white/[0.02]">
                  <Image
                    src={research.architectureDiagram}
                    alt="System architecture diagram"
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="glass-card p-5 flex flex-col justify-center items-center text-center">
                <Target size={22} className="text-cyan" />
                <p className="font-mono text-3xl font-bold text-gradient mt-3">90%+</p>
                <p className="font-body text-xs text-white/50 mt-1">
                  Target precision (CNN + RNN/LSTM hybrid, per the paper)
                </p>
              </div>
            </div>
          </OSWindow>
        </motion.div>
      </div>
    </section>
  );
}
