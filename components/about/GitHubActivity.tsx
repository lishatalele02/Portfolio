"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/data";
import OSWindow from "@/components/ui/OSWindow";

export default function GitHubActivity() {
  const username = profile.social.github.split("/").pop();

  return (
    <div className="mx-auto max-w-6xl px-6 -mt-4 mb-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <OSWindow title={`github.com/${username} — contributions`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://ghchart.rshah.org/8B5CF6/${username}`}
            alt={`${username} GitHub contribution graph`}
            className="w-full h-auto opacity-90"
            loading="lazy"
          />
          <a
            href={profile.social.github}
            className="font-mono text-xs text-cyan hover:text-white transition-colors mt-3 inline-block"
          >
            View full GitHub profile →
          </a>
        </OSWindow>
      </motion.div>
    </div>
  );
}
