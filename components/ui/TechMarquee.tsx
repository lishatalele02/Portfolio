"use client";

import { marqueeTech } from "@/lib/data";

export default function TechMarquee() {
  // duplicate the list so the scroll loop is seamless
  const items = [...marqueeTech, ...marqueeTech];

  return (
    <div className="relative py-6 overflow-hidden border-y border-border/60 bg-white/[0.02]">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-base to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-base to-transparent z-10" />

      <div className="flex gap-10 w-max animate-marquee">
        {items.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="font-mono text-sm text-white/40 whitespace-nowrap flex items-center gap-2"
          >
            <span className="w-1 h-1 rounded-full bg-cyan/60" />
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
