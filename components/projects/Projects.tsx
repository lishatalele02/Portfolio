"use client";

import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, ProjectCategory } from "@/lib/data";
import ProjectCard from "./ProjectCard";
import HolographicOrb from "@/components/ui/HolographicOrb";
import MLWorkflow from "./MLWorkflow";

const FILTERS: ("All" | ProjectCategory)[] = ["All", "ML", "CV", "NLP", "Research", "Deployment"];

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const gridRef = useRef<HTMLDivElement>(null);

  const handleWorkflowSelect = (category: ProjectCategory) => {
    setFilter(category);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const filtered = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.categories.includes(filter as ProjectCategory)),
    [filter]
  );

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-start justify-between gap-6">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="font-display text-3xl sm:text-4xl font-bold text-white"
            >
              Projects
            </motion.h2>
            <p className="font-body text-white/50 mt-2">
              A selection of applied AI/ML work — from research to deployed products.
            </p>
          </div>
          <HolographicOrb />
        </div>

        <MLWorkflow onSelect={handleWorkflowSelect} />

        <div ref={gridRef} className="flex flex-wrap gap-2 mt-10 scroll-mt-28">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`font-mono text-xs px-3.5 py-1.5 rounded-full border transition-colors ${
                filter === f
                  ? "bg-grad-primary text-white border-transparent shadow-glow"
                  : "border-border text-white/60 hover:text-white hover:border-cyan/40"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <p className="font-body text-white/40 text-sm mt-8">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
