"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, FlaskConical, Briefcase, Globe, MapPin } from "lucide-react";
import { profile, timeline, quickFacts, education } from "@/lib/data";
import TiltCard from "@/components/ui/TiltCard";

const ICONS: Record<string, React.ElementType> = {
  GraduationCap,
  BookOpen,
  FlaskConical,
  Briefcase,
  Globe,
  MapPin,
};

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-display text-3xl sm:text-4xl font-bold text-white"
        >
          About
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 mt-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-body text-white/70 leading-relaxed"
          >
            {profile.description} I'm currently pursuing my B.E. in Artificial
            Intelligence and Data Science, building on a diploma in AI &amp;
            ML, and I care most about taking models from notebook to
            production — pipelines that actually ship.
          </motion.p>

          <div className="relative pl-6 border-l border-border space-y-8">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year + item.label}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative"
              >
                <span className="absolute -left-[29px] top-1 w-2.5 h-2.5 rounded-full bg-cyan shadow-glow" />
                <p className="font-mono text-xs text-cyan">{item.year}</p>
                <p className="font-body text-sm text-white/70 mt-1">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick facts + education — fills the space, grounded in real CV facts only */}
        <div className="grid md:grid-cols-2 gap-6 mt-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <TiltCard className="glass-card p-6 h-full">
              <h3 className="font-display text-sm font-semibold text-cyan mb-4">
                Quick Facts
              </h3>
              <ul className="space-y-3">
                {quickFacts.map((fact) => {
                  const Icon = ICONS[fact.icon] ?? MapPin;
                  return (
                    <li key={fact.text} className="flex items-start gap-2.5">
                      <Icon size={15} className="text-purple shrink-0 mt-0.5" />
                      <span className="font-body text-sm text-white/70">{fact.text}</span>
                    </li>
                  );
                })}
              </ul>
            </TiltCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <TiltCard className="glass-card p-6 h-full">
              <h3 className="font-display text-sm font-semibold text-cyan mb-4">
                Education
              </h3>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.school} className="flex gap-3">
                    <GraduationCap size={18} className="text-purple shrink-0 mt-0.5" />
                    <div>
                      <p className="font-body text-sm text-white/80 leading-snug">
                        {edu.degree}
                      </p>
                      <p className="font-mono text-xs text-white/40 mt-1">
                        {edu.school}
                      </p>
                      <p className="font-mono text-xs text-white/30">{edu.period}</p>
                    </div>
                  </div>
                ))}
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
