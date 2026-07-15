"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-display text-3xl sm:text-4xl font-bold text-white"
        >
          Experience
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {experience.map((job, i) => (
            <motion.div
              key={job.org}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="glass-card p-6"
            >
              <div className="flex items-baseline justify-between gap-3 flex-wrap">
                <h3 className="font-display text-lg font-semibold text-white">
                  {job.org}
                </h3>
                <span className="font-mono text-[11px] text-white/40">
                  {job.period}
                </span>
              </div>
              <p className="font-body text-sm text-cyan mt-1">{job.role}</p>

              <ul className="mt-4 space-y-2">
                {job.responsibilities.map((r) => (
                  <li key={r} className="font-body text-sm text-white/60 flex gap-2">
                    <span className="text-purple">•</span> {r}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-4">
                {job.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] px-2 py-1 rounded-md bg-white/5 border border-border text-white/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
