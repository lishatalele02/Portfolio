"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";
import { stats } from "@/lib/data";

export default function StatsBar() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
        >
          <p className="font-mono text-3xl font-bold text-gradient">
            <CountUp end={stat.value} duration={1.6} enableScrollSpy scrollSpyOnce />
            {stat.suffix}
          </p>
          <p className="font-body text-sm text-white/60 mt-1">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
