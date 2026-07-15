"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "@/lib/data";
import OSWindow from "@/components/ui/OSWindow";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    // TODO: wire to EmailJS or Resend per the plan. For now, falls back to mailto
    // so the form is functional even before that integration exists.
    const subject = encodeURIComponent(`Portfolio contact from ${name || "someone"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-4xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-display text-3xl sm:text-4xl font-bold text-white"
        >
          Contact
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10"
        >
          <OSWindow title="mail.app — new message">
          <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="font-body text-white/60 leading-relaxed">
              Open to AI/ML internship and entry-level roles. Reach out directly.
            </p>

            <div className="mt-6 space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors"
              >
                <Mail size={16} className="text-cyan" /> {profile.email}
              </a>
              <a
                href={profile.social.github}
                className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors"
              >
                <Github size={16} className="text-cyan" /> GitHub
              </a>
              <a
                href={profile.social.linkedin}
                className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors"
              >
                <Linkedin size={16} className="text-cyan" /> LinkedIn
              </a>
              <p className="flex items-center gap-3 text-sm text-white/50">
                <MapPin size={16} className="text-cyan" /> {profile.location}
              </p>
            </div>
          </div>

          </div>
          </OSWindow>
        </motion.div>
      </div>
    </section>
  );
}
