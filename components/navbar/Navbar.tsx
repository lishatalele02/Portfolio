"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wifi, BatteryFull, Search, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/constants";
import { profile } from "@/lib/data";
import Magnetic from "@/components/ui/Magnetic";
import TrafficLights from "@/components/ui/TrafficLights";

const MENU_ITEMS = ["File", "Edit", "View", "Window", "Help"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [active, setActive] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      setDate(now.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }));
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={[
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-base/80 backdrop-blur-xl border-b border-border"
          : "bg-base/40 backdrop-blur-md border-b border-transparent",
      ].join(" ")}
    >
      {/* Real macOS-style menu bar */}
      <div className="mx-auto max-w-6xl px-6 flex items-center justify-between py-1.5 border-b border-border/40">
        <div className="flex items-center gap-4">
          <TrafficLights />
          <ul className="hidden sm:flex items-center gap-4 font-body text-[11px] text-white/45">
            {MENU_ITEMS.map((item) => (
              <li key={item} className="hover:text-white/80 transition-colors cursor-default">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-3 text-white/40">
          <Search size={12} className="hidden sm:block" />
          <Wifi size={13} />
          <span className="flex items-center gap-1">
            <BatteryFull size={15} />
            <span className="font-mono text-[10px]">100%</span>
          </span>
          <span className="font-mono text-[10px] hidden sm:inline">{date}</span>
          <span className="font-mono text-[10px]">{time}</span>
        </div>
      </div>

      {/* main nav row */}
      <nav className="mx-auto max-w-6xl px-6 flex items-center justify-between py-3.5">
        <a
          href="#home"
          className="font-display text-lg font-bold tracking-tight text-gradient"
        >
          Lisha
        </a>

        <ul className="hidden md:flex items-center gap-8 font-body text-sm text-white/80">
          {navLinks.map((link) => (
            <li key={link.href} className="relative py-1">
              <a
                href={link.href}
                className={`transition-colors ${
                  active === link.href ? "text-white" : "hover:text-white"
                }`}
              >
                {link.label}
              </a>
              {active === link.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-grad-primary shadow-glow"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </li>
          ))}
        </ul>

        <Magnetic>
          <a
            href={profile.resumeUrl}
            className="hidden md:inline-flex items-center rounded-full px-4 py-2 text-sm font-medium font-body bg-grad-primary text-white shadow-glow hover:opacity-90 transition-opacity"
          >
            Resume
          </a>
        </Magnetic>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="md:hidden text-white/80 hover:text-white transition-colors"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* mobile dropdown panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-border bg-base/95 backdrop-blur-xl"
          >
            <ul className="px-6 py-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block font-body text-sm py-1.5 ${
                      active === link.href ? "text-cyan" : "text-white/75"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={profile.resumeUrl}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center rounded-full px-4 py-2 mt-2 text-sm font-medium font-body bg-grad-primary text-white shadow-glow"
                >
                  Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
