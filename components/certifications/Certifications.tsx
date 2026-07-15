"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { certifications } from "@/lib/data";
import TiltCard from "@/components/ui/TiltCard";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-display text-3xl sm:text-4xl font-bold text-white"
        >
          Certifications
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <TiltCard className="glass-card p-5 h-full flex items-center gap-4 group">
                <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center overflow-hidden shrink-0">
                  <div className="relative w-9 h-9">
                    <Image
                      src={cert.logo}
                      alt={`${cert.issuer} logo`}
                      fill
                      sizes="36px"
                      className="object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
                    />
                  </div>
                </div>
                <div>
                  <p className="font-body text-sm text-white/80 leading-snug">
                    {cert.name}
                  </p>
                  <p className="font-mono text-xs text-white/40 mt-1">{cert.issuer}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
