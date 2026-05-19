"use client";

import { useRef, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { heroContainer, heroText } from "@/lib/animations";
import { MagneticButton } from "@/components/ui/MagneticButton";

const SCAN_RINGS = [0.28, 0.52, 0.76, 1.0];

const telemetry = [
  { label: "sys.status", value: "// online", delay: 2.6, side: "right" as const },
  { label: "nav.mode", value: "// autonomous", delay: 2.9, side: "right" as const },
  { label: "lidar.sync", value: "// 0.94ms", delay: 3.2, side: "left" as const },
  { label: "ai.inference", value: "// ready", delay: 3.5, side: "left" as const },
];

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scanOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${x}%`);
    el.style.setProperty("--my", `${y}%`);
  }, []);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
      style={{ "--mx": "50%", "--my": "50%" } as React.CSSProperties}
    >
      {/* Parallax grid background */}
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(circle 320px at var(--mx, 50%) var(--my, 50%), rgba(59,130,246,0.055) 0%, transparent 100%),
              linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)
            `,
            backgroundSize: "100% 100%, 52px 52px, 52px 52px",
            transition: "background-position 0.1s linear",
          }}
        />
      </motion.div>

      {/* LiDAR scan visualization */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ opacity: scanOpacity }}
      >
        {/* Concentric scan rings */}
        {SCAN_RINGS.map((scale, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${scale * 88}vmin`,
              height: `${scale * 88}vmin`,
              border: `1px solid rgba(59,130,246,${0.032 - i * 0.005})`,
              animation: `scan-pulse ${5 + i * 1.2}s ease-in-out ${i * 0.6}s infinite`,
            }}
          />
        ))}

        {/* Rotating sweep arm */}
        <motion.div
          className="absolute flex items-center justify-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          style={{ width: "44vmin", height: "44vmin" }}
        >
          <div
            className="absolute"
            style={{
              top: "50%",
              left: "50%",
              width: "50%",
              height: "1px",
              transformOrigin: "0 0",
              background:
                "linear-gradient(90deg, rgba(59,130,246,0.5), rgba(96,165,250,0.08), transparent)",
              boxShadow: "0 0 8px rgba(59,130,246,0.12)",
            }}
          />
        </motion.div>

        {/* Center reticle */}
        <div className="absolute" style={{ width: 8, height: 8 }}>
          <div className="w-full h-full rounded-full border border-blue-500/30 bg-blue-500/10" />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: 2,
              height: 2,
              borderRadius: "50%",
              background: "rgba(96,165,250,0.6)",
            }}
          />
        </div>

        {/* Crosshair lines */}
        <div
          className="absolute"
          style={{
            width: "22vmin",
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(59,130,246,0.08), transparent)",
          }}
        />
        <div
          className="absolute"
          style={{
            width: "1px",
            height: "22vmin",
            background:
              "linear-gradient(180deg, transparent, rgba(59,130,246,0.08), transparent)",
          }}
        />
      </motion.div>

      {/* Ambient glow blobs — deeper layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute"
          style={{
            top: "10%",
            left: "5%",
            width: 750,
            height: 750,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 68%)",
            filter: "blur(60px)",
          }}
          animate={{ x: [0, 28, 0], y: [0, -16, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute"
          style={{
            bottom: "10%",
            right: "5%",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 68%)",
            filter: "blur(60px)",
          }}
          animate={{ x: [0, -20, 0], y: [0, 16, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
        />
        <motion.div
          className="absolute"
          style={{
            top: "40%",
            right: "25%",
            width: 380,
            height: 380,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(59,130,246,0.045) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
          animate={{ x: [0, 18, 0], y: [0, -24, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      {/* Telemetry readouts */}
      {telemetry.map((t) => (
        <motion.div
          key={t.label}
          className={`absolute ${t.side === "right" ? "right-8 lg:right-16 text-right" : "left-8 lg:left-16 text-left"} hidden lg:block pointer-events-none`}
          style={{
            top: t.side === "right"
              ? `${28 + telemetry.filter(x => x.side === "right").indexOf(t) * 10}%`
              : `${38 + telemetry.filter(x => x.side === "left").indexOf(t) * 10}%`,
          }}
          initial={{ opacity: 0, x: t.side === "right" ? 12 : -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: t.delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="text-[9px] text-white/14 font-mono tracking-[0.16em] uppercase mb-0.5">
            {t.label}
          </div>
          <div className="text-[11px] text-blue-400/35 font-mono">
            {t.value}
          </div>
        </motion.div>
      ))}

      {/* Main content */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-7"
        >
          {/* Status badge */}
          <motion.div
            variants={heroText}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.09] bg-white/[0.035] text-[11px] text-white/40 tracking-[0.18em] uppercase"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Mechatronics · Robotics · AI
          </motion.div>

          {/* Name display */}
          <motion.h1
            variants={heroText}
            className="font-black tracking-[-0.05em] leading-none text-white/88"
            style={{ fontSize: "clamp(3.5rem, 13vw, 9.5rem)" }}
          >
            ANIRUTHAN
          </motion.h1>

          {/* Tagline */}
          <motion.div variants={heroText} className="space-y-2">
            <p
              className="font-semibold text-white/72 leading-tight"
              style={{ fontSize: "clamp(1.1rem, 3vw, 1.9rem)" }}
            >
              Jack of all trades.
            </p>
            <p
              className="text-white/36 leading-snug"
              style={{ fontSize: "clamp(0.9rem, 2.2vw, 1.35rem)" }}
            >
              Building across design, robotics, software, and business.
            </p>
          </motion.div>

          {/* Secondary line */}
          <motion.p
            variants={heroText}
            className="max-w-md text-[13px] text-white/24 leading-relaxed"
          >
            Intelligent systems, automation solutions, and experimental technology.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={heroText}
            className="flex flex-col sm:flex-row items-center gap-4 pt-2"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-[13px] font-medium transition-colors duration-300 overflow-hidden"
              strength={0.3}
            >
              <span>View Projects</span>
              <span className="group-hover:translate-x-0.5 transition-transform duration-200 text-blue-200">
                →
              </span>
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/10 text-white/55 text-[13px] font-medium hover:border-white/22 hover:text-white/85 transition-all duration-300"
              strength={0.3}
            >
              Contact Me
            </MagneticButton>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            variants={heroText}
            className="flex items-center gap-10 pt-5 mt-2 border-t border-white/[0.06] w-full justify-center"
          >
            {[
              { value: "3+", label: "Years building" },
              { value: "10+", label: "Projects shipped" },
              { value: "6+", label: "Domains" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-lg font-bold text-white/82">{stat.value}</div>
                <div className="text-[11px] text-white/26 mt-0.5 tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.0, duration: 0.9 }}
      >
        <span className="text-[9px] text-white/18 tracking-[0.24em] uppercase font-mono">
          scroll
        </span>
        <motion.div
          className="w-px h-10 origin-top"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.22), transparent)",
          }}
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
