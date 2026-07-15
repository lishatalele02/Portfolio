"use client";

import { motion } from "framer-motion";
import { skillCategories, spokenLanguages } from "@/lib/data";
import TiltCard from "@/components/ui/TiltCard";

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-display text-3xl sm:text-4xl font-bold text-white"
        >
          Skills
        </motion.h2>
        <p className="font-body text-white/50 mt-2">
          Self-assessed proficiency — a visual sense of depth, not a precise score.
        </p>

        <div className="grid sm:grid-cols-2 gap-5 mt-10">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
            >
              <TiltCard className="glass-card p-6 h-full">
                <h3 className="font-display text-sm font-semibold text-cyan mb-5">
                  {cat.category}
                </h3>
                <div className="space-y-4">
                  {cat.items.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-body text-xs text-white/75">{skill.name}</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: si * 0.06, ease: "easeOut" }}
                          className="h-full rounded-full bg-grad-primary"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Spoken languages — kept as simple chips; a proficiency bar doesn't fit fluency well */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mt-6"
        >
          <p className="font-mono text-[11px] text-white/40 uppercase tracking-wide mb-2">
            Languages
          </p>
          <div className="flex flex-wrap gap-2">
            {spokenLanguages.map((lang) => (
              <span
                key={lang}
                className="font-body text-xs px-3 py-1.5 rounded-full border border-border bg-panel text-white/70"
              >
                {lang}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
