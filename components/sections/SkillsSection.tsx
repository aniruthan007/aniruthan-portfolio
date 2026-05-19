"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { TiltCard } from "@/components/ui/TiltCard";

const capabilities = [
  {
    symbol: "◈",
    title: "Building Digital Automation Solutions",
    desc: "End-to-end pipelines connecting sensors, logic, and dashboards",
    accent: "blue",
  },
  {
    symbol: "⊕",
    title: "Embedded Intelligence Systems",
    desc: "Running AI inference on microcontrollers and constrained hardware",
    accent: "purple",
  },
  {
    symbol: "◉",
    title: "Robotics & Autonomous Systems",
    desc: "Perception, planning, and control for mobile and fixed robotics",
    accent: "blue",
  },
  {
    symbol: "⊟",
    title: "Industrial IoT Integration",
    desc: "Factory-floor connectivity via MQTT, OPC-UA, and Modbus",
    accent: "purple",
  },
  {
    symbol: "◎",
    title: "Edge AI Deployment",
    desc: "Optimizing and shipping ML models on resource-constrained devices",
    accent: "blue",
  },
  {
    symbol: "⊞",
    title: "Hardware & Sensor Integration",
    desc: "Bridging physical and digital with precise sensor fusion",
    accent: "purple",
  },
  {
    symbol: "⊡",
    title: "Intelligent Control Systems",
    desc: "Closed-loop automation with feedback, PID, and adaptive logic",
    accent: "blue",
  },
  {
    symbol: "◐",
    title: "Experimental Product Development",
    desc: "Rapid iteration from napkin sketch to working prototype",
    accent: "purple",
  },
  {
    symbol: "⊛",
    title: "Embedded Linux Development",
    desc: "Custom Linux images and daemons for Raspberry Pi and beyond",
    accent: "blue",
  },
  {
    symbol: "◑",
    title: "Computer Vision Applications",
    desc: "Real-time detection, tracking, and recognition with YOLO and OpenCV",
    accent: "purple",
  },
  {
    symbol: "⊜",
    title: "Industrial Communication Systems",
    desc: "Robust fieldbus and wireless networks for harsh environments",
    accent: "blue",
  },
  {
    symbol: "◍",
    title: "Rapid Prototyping & Testing",
    desc: "3D printing, PCB reading, bench testing, and field validation",
    accent: "purple",
  },
];

function CapabilityCard({ cap }: { cap: (typeof capabilities)[0] }) {
  const isBlue = cap.accent === "blue";
  const symbolColor = isBlue
    ? "rgba(96,165,250,0.65)"
    : "rgba(167,139,250,0.65)";

  return (
    <motion.div variants={fadeInUp}>
      <TiltCard
        className="relative rounded-2xl p-6 border border-white/[0.07] bg-white/[0.022] overflow-hidden hover:border-white/[0.12] transition-colors duration-300 h-full"
        glowColor={
          isBlue
            ? "rgba(59,130,246,0.1)"
            : "rgba(139,92,246,0.1)"
        }
        intensity={6}
      >
        <div className="space-y-3">
          <div
            className="text-[1.3rem]"
            style={{ color: symbolColor }}
          >
            {cap.symbol}
          </div>
          <h3 className="text-[13px] font-semibold text-white/82 leading-snug">
            {cap.title}
          </h3>
          <p className="text-[11px] text-white/32 leading-relaxed">{cap.desc}</p>
        </div>

        {/* Bottom accent */}
        <div
          className="absolute bottom-0 left-4 right-4 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: isBlue
              ? "linear-gradient(90deg, transparent, rgba(59,130,246,0.45), transparent)"
              : "linear-gradient(90deg, transparent, rgba(139,92,246,0.45), transparent)",
          }}
        />
      </TiltCard>
    </motion.div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-32 px-6 lg:px-8 overflow-hidden">
      <div
        className="absolute inset-y-0 left-0 w-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at left center, rgba(59,130,246,0.035) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-16"
        >
          <motion.div variants={fadeInUp} className="max-w-2xl">
            <span className="text-[11px] font-medium text-blue-400/80 tracking-[0.2em] uppercase font-mono">
              Capabilities
            </span>
            <h2 className="mt-3 text-4xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-tight">
              What I build
            </h2>
            <p className="mt-4 text-white/32 text-[1.05rem] leading-relaxed">
              A spectrum of engineering capabilities across hardware, software,
              and intelligent systems.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {capabilities.map((cap) => (
              <CapabilityCard key={cap.title} cap={cap} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
