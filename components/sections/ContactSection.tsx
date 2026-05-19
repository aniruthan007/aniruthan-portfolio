"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { MagneticButton } from "@/components/ui/MagneticButton";

const socialLinks = [
  { name: "GitHub", short: "GH", href: "#" },
  { name: "LinkedIn", short: "in", href: "#" },
  { name: "X / Twitter", short: "X", href: "#" },
  { name: "Email", short: "@", href: "mailto:aniruthan.mailbox@gmail.com" },
];

type FormState = { name: string; email: string; message: string };
type SendStatus = "idle" | "sending" | "sent";

export function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<SendStatus>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  const update =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-white/[0.025] border border-white/[0.07] text-white/78 text-[13px] placeholder:text-white/18 focus:outline-none focus:border-blue-500/35 focus:bg-white/[0.04] transition-all duration-250";

  return (
    <section id="contact" className="relative py-32 px-6 lg:px-8 overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(59,130,246,0.045) 0%, transparent 65%)",
          filter: "blur(70px)",
        }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-28">
          {/* Left */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-10"
          >
            <motion.div variants={fadeInUp}>
              <span className="text-[11px] font-medium text-blue-400/80 tracking-[0.2em] uppercase font-mono">
                Contact
              </span>
              <h2 className="mt-3 text-4xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-tight">
                Let&apos;s build{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  something.
                </span>
              </h2>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="text-white/34 text-[1.05rem] leading-relaxed max-w-sm"
            >
              Open to collaborations, internships, and experimental projects in
              robotics, embedded systems, and AI.
            </motion.p>

            <motion.div variants={fadeInUp} className="space-y-4">
              <p className="text-[10px] text-white/22 tracking-[0.2em] uppercase font-mono">
                Find me on
              </p>
              <div className="flex gap-3">
                {socialLinks.map((link) => (
                  <MagneticButton
                    key={link.name}
                    as="a"
                    href={link.href}
                    className="w-10 h-10 rounded-xl border border-white/[0.07] bg-white/[0.025] flex items-center justify-center text-[11px] font-bold text-white/36 hover:text-white/75 hover:border-white/14 hover:bg-white/[0.045] transition-all duration-250"
                    strength={0.35}
                  >
                    {link.short}
                  </MagneticButton>
                ))}
              </div>
            </motion.div>

            {/* Engineering identity accent */}
            <motion.div
              variants={fadeInUp}
              className="pt-4 border-t border-white/[0.05]"
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1 h-1 rounded-full bg-blue-400/30"
                      animate={{ opacity: [0.3, 0.8, 0.3] }}
                      transition={{
                        duration: 1.6,
                        repeat: Infinity,
                        delay: i * 0.35,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </div>
                <span className="text-[10px] text-white/18 font-mono tracking-wider">
                  response within 24h
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {status === "sent" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-center rounded-3xl border border-white/[0.07] bg-white/[0.02] p-16 text-center"
              >
                <div className="space-y-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 22 }}
                    className="w-10 h-10 mx-auto rounded-full border border-blue-500/30 bg-blue-500/10 flex items-center justify-center"
                  >
                    <span className="text-blue-400 text-sm">✓</span>
                  </motion.div>
                  <h3 className="text-[15px] font-semibold text-white/82">
                    Message sent
                  </h3>
                  <p className="text-[12px] text-white/30">
                    I&apos;ll get back to you soon.
                  </p>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {(
                  [
                    { field: "name" as const, label: "Name", type: "text", placeholder: "Your name" },
                    { field: "email" as const, label: "Email", type: "email", placeholder: "your@email.com" },
                  ] as const
                ).map(({ field, label, type, placeholder }) => (
                  <div key={field} className="space-y-1.5">
                    <label className="block text-[11px] text-white/28 tracking-wide font-mono">
                      {label}
                    </label>
                    <input
                      type={type}
                      placeholder={placeholder}
                      required
                      value={form[field]}
                      onChange={update(field)}
                      className={inputClass}
                    />
                  </div>
                ))}

                <div className="space-y-1.5">
                  <label className="block text-[11px] text-white/28 tracking-wide font-mono">
                    Message
                  </label>
                  <textarea
                    placeholder="Tell me about your project..."
                    rows={5}
                    required
                    value={form.message}
                    onChange={update("message")}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <MagneticButton
                  as="button"
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[13px] font-medium transition-colors duration-250 disabled:opacity-50 disabled:cursor-not-allowed"
                  strength={0.15}
                >
                  {status === "sending" ? (
                    <span className="flex items-center justify-center gap-2">
                      <motion.span
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                      >
                        Sending
                      </motion.span>
                      <span className="flex gap-0.5">
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            className="w-1 h-1 rounded-full bg-white/60 inline-block"
                            animate={{ y: [0, -3, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }}
                          />
                        ))}
                      </span>
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </MagneticButton>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
