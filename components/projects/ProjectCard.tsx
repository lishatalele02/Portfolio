"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/lib/data";
import TiltCard from "@/components/ui/TiltCard";
import TrafficLights from "@/components/ui/TrafficLights";
import { useRobot } from "@/components/ui/RobotContext";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const { setHoverMessage } = useRobot();
  const hasMultipleImages = project.images.length > 1;

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDirection(1);
    setImgIndex((i) => (i + 1) % project.images.length);
  };
  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDirection(-1);
    setImgIndex((i) => (i - 1 + project.images.length) % project.images.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.94, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: "easeOut" }}
      onHoverStart={() => setHoverMessage(`${project.name} — take a look →`)}
      onHoverEnd={() => setHoverMessage(null)}
    >
      <TiltCard className="os-window-shadow glass-card overflow-hidden flex flex-col group">
        <div className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-b from-white/[0.07] to-white/[0.02] border-b border-border">
          <TrafficLights onMaximize={() => setOpen((v) => !v)} />
          <span className="font-mono text-[10px] text-white/40 ml-2 truncate">
            {project.slug}.exe
          </span>
        </div>
        <div className="relative w-full aspect-[16/10] bg-panel overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={imgIndex}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={project.images[imgIndex]}
                alt={`${project.name} screenshot ${imgIndex + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 380px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </motion.div>
          </AnimatePresence>

          {project.featured && (
            <span className="absolute top-3 left-3 font-mono text-[10px] px-2 py-1 rounded-full bg-grad-primary text-white z-10">
              Featured
            </span>
          )}

          {hasMultipleImages && (
            <>
              <button
                onClick={prevImage}
                aria-label="Previous screenshot"
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-base/60 backdrop-blur flex items-center justify-center text-white/70 hover:text-white hover:bg-base/80 transition-colors opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                onClick={nextImage}
                aria-label="Next screenshot"
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-base/60 backdrop-blur flex items-center justify-center text-white/70 hover:text-white hover:bg-base/80 transition-colors opacity-0 group-hover:opacity-100"
              >
                <ChevronRight size={15} />
              </button>
              <div className="absolute bottom-2 inset-x-0 flex justify-center gap-1.5 z-10">
                {project.images.map((_, i) => (
                  <span
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full transition-colors ${
                      i === imgIndex ? "bg-cyan" : "bg-white/30"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-display text-lg font-semibold text-white leading-snug">
            {project.name}
          </h3>
          {project.period && (
            <p className="font-mono text-[11px] text-white/40 mt-1">{project.period}</p>
          )}
          <p className="font-body text-sm text-white/60 mt-3 leading-relaxed">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10px] px-2 py-1 rounded-md bg-white/5 border border-border text-white/60"
              >
                {tech}
              </span>
            ))}
          </div>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-border space-y-3">
                  <div>
                    <p className="font-mono text-[10px] text-cyan uppercase tracking-wide">Problem</p>
                    <p className="font-body text-sm text-white/60 mt-1">{project.problem}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-cyan uppercase tracking-wide">Solution</p>
                    <p className="font-body text-sm text-white/60 mt-1">{project.solution}</p>
                  </div>
                  {project.features && project.features.length > 0 && (
                    <div>
                      <p className="font-mono text-[10px] text-cyan uppercase tracking-wide">Key Features</p>
                      <ul className="mt-1 space-y-1">
                        {project.features.map((f) => (
                          <li key={f} className="font-body text-sm text-white/60 flex gap-2">
                            <span className="text-cyan">•</span> {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div>
                    <p className="font-mono text-[10px] text-cyan uppercase tracking-wide">Results</p>
                    <ul className="mt-1 space-y-1">
                      {project.results.map((r) => (
                        <li key={r} className="font-body text-sm text-white/60 flex gap-2">
                          <span className="text-purple">•</span> {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between mt-5 pt-4">
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center gap-1 font-body text-xs text-white/70 hover:text-white transition-colors"
            >
              {open ? "Show less" : "Learn more"}
              <ChevronDown
                size={14}
                className={`transition-transform ${open ? "rotate-180" : ""}`}
              />
            </button>

            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  aria-label={`${project.name} on GitHub`}
                  className="text-white/50 hover:text-white transition-colors"
                >
                  <Github size={16} />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  aria-label={`${project.name} live demo`}
                  className="text-white/50 hover:text-white transition-colors"
                >
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}
