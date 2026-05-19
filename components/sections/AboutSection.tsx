"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { TiltCard } from "@/components/ui/TiltCard";

const traits = [
  {
    label: "Mechatronics Engineer",
    desc: "Systems that bridge hardware and software",
    accent: "blue",
  },
  {
    label: "Multidisciplinary Creator",
    desc: "Design, code, circuits — one vision",
    accent: "purple",
  },
  {
    label: "Experimental Builder",
    desc: "Concept to prototype at speed",
    accent: "blue",
  },
  {
    label: "Technical Innovator",
    desc: "AI, robotics, IoT — future-forward",
    accent: "purple",
  },
];

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const floatY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <section
      ref={ref}
      id="about"
      className="relative py-32 px-6 lg:px-8 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Blueprint corner accent */}
      <motion.div
        className="absolute top-12 right-12 pointer-events-none hidden lg:block"
        style={{ y: floatY }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.4 }}
      >
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <rect x="1" y="1" width="30" height="30" stroke="rgba(59,130,246,0.1)" strokeWidth="0.5" />
          <rect x="40" y="1" width="79" height="79" stroke="rgba(59,130,246,0.06)" strokeWidth="0.5" />
          <line x1="1" y1="40" x2="30" y2="40" stroke="rgba(59,130,246,0.08)" strokeWidth="0.5" />
          <line x1="60" y1="1" x2="60" y2="79" stroke="rgba(59,130,246,0.05)" strokeWidth="0.5" />
          <line x1="40" y1="40" x2="120" y2="40" stroke="rgba(59,130,246,0.05)" strokeWidth="0.5" />
          <circle cx="60" cy="40" r="3" stroke="rgba(59,130,246,0.12)" strokeWidth="0.5" />
          <circle cx="60" cy="40" r="1" fill="rgba(59,130,246,0.2)" />
          <text x="44" y="95" fill="rgba(59,130,246,0.18)" fontSize="7" fontFamily="monospace">REV 2.4.1</text>
          <text x="44" y="106" fill="rgba(59,130,246,0.12)" fontSize="6" fontFamily="monospace">MECH/SYS</text>
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          {/* Left */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-8"
          >
            <motion.div variants={fadeInUp}>
              <span className="text-[11px] font-medium text-blue-400/80 tracking-[0.2em] uppercase font-mono">
                About
              </span>
              <h2 className="mt-3 text-4xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-tight">
                Engineering at the{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  intersection
                </span>
              </h2>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-4">
              <p className="text-white/52 leading-relaxed text-[1.05rem]">
                I&apos;m a mechatronics engineering student with a passion for building
                systems at the intersection of hardware, software, and
                intelligence.
              </p>
              <p className="text-white/30 leading-relaxed text-sm">
                My work spans robotics and autonomous systems, embedded Linux
                devices, industrial IoT networks, edge AI deployment, and
                product design. I believe the most interesting problems live at
                the boundaries between disciplines.
              </p>
            </motion.div>

            <motion.a
              variants={fadeInUp}
              href="#projects"
              data-hover
              className="group inline-flex items-center gap-2 text-sm text-blue-400/70 hover:text-blue-300 transition-colors duration-200"
            >
              See my work
              <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
            </motion.a>
          </motion.div>

          {/* Right: trait grid with tilt */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-2 gap-3.5"
          >
            {traits.map((trait, i) => {
              const isBlue = trait.accent === "blue";
              return (
                <motion.div key={trait.label} variants={fadeInUp}>
                  <TiltCard
                    className="rounded-2xl p-5 border border-white/[0.07] bg-white/[0.025] hover:border-white/[0.11] transition-colors duration-300 h-full"
                    glowColor={
                      isBlue
                        ? "rgba(59,130,246,0.12)"
                        : "rgba(139,92,246,0.12)"
                    }
                    intensity={7}
                  >
                    <div className="space-y-2.5">
                      <div
                        className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                        style={{
                          background: isBlue
                            ? "rgba(96,165,250,0.7)"
                            : "rgba(167,139,250,0.7)",
                        }}
                      />
                      <div className="text-[13px] font-semibold text-white/78 leading-snug">
                        {trait.label}
                      </div>
                      <div className="text-[11px] text-white/32 leading-relaxed">
                        {trait.desc}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
