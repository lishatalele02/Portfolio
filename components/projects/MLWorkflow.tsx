"use client";

import { motion } from "framer-motion";
import { Database, Sparkles, Cpu, CheckCircle2, Rocket, ChevronRight, ChevronDown } from "lucide-react";
import type { ProjectCategory } from "@/lib/data";

const STAGES: { label: string; icon: React.ElementType; category: ProjectCategory }[] = [
  { label: "Dataset", icon: Database, category: "Research" },
  { label: "Cleaning", icon: Sparkles, category: "ML" },
  { label: "Training", icon: Cpu, category: "ML" },
  { label: "Evaluation", icon: CheckCircle2, category: "Research" },
  { label: "Deployment", icon: Rocket, category: "Deployment" },
];

export default function MLWorkflow({
  onSelect,
}: {
  onSelect: (category: ProjectCategory) => void;
}) {
  return (
    <div className="glass-card p-6 sm:p-8 mt-8">
      <p className="font-mono text-[11px] text-white/40 uppercase tracking-wide mb-6">
        How I build ML systems — hover a stage, click to jump to related projects
      </p>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1 sm:gap-0">
        {STAGES.map((stage, i) => {
          const Icon = stage.icon;
          return (
            <div key={stage.label} className="flex flex-col sm:flex-row sm:flex-1 items-center">
              <motion.button
                onClick={() => onSelect(stage.category)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group w-full sm:flex-1 flex flex-col items-center gap-2 py-4 px-3 rounded-xl border border-border hover:border-cyan/60 hover:shadow-glow transition-all"
              >
                <Icon
                  size={20}
                  className="text-white/50 group-hover:text-cyan transition-colors"
                />
                <span className="font-mono text-xs text-white/60 group-hover:text-white transition-colors">
                  {stage.label}
                </span>
              </motion.button>

              {i < STAGES.length - 1 && (
                <div className="text-white/20 py-1 sm:py-0 sm:px-1 shrink-0">
                  <ChevronDown size={16} className="sm:hidden" />
                  <ChevronRight size={16} className="hidden sm:block" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
