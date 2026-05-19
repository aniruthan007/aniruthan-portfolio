"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { TiltCard } from "@/components/ui/TiltCard";

const projects = [
  {
    title: "Autonomous Robot Navigation",
    description:
      "ROS2-based mobile robot with SLAM navigation, obstacle avoidance, and real-time path planning using LiDAR and depth cameras.",
    tech: ["ROS2", "Python", "SLAM", "OpenCV"],
    category: "Robotics",
    status: "In Progress",
    accent: "blue",
    symbol: "⊕",
  },
  {
    title: "Edge AI Vision System",
    description:
      "YOLOv8 object detection pipeline optimized for Raspberry Pi 4 using ONNX runtime. Real-time inference at 15+ FPS on edge hardware.",
    tech: ["YOLOv8", "ONNX", "Python", "Raspberry Pi"],
    category: "Edge AI",
    status: "Completed",
    accent: "purple",
    symbol: "◉",
  },
  {
    title: "Industrial IoT Dashboard",
    description:
      "MQTT-based sensor network with Node-RED flows and real-time monitoring dashboard for factory-floor automation and alerting.",
    tech: ["MQTT", "Node-RED", "Python", "ESP32"],
    category: "IoT",
    status: "Completed",
    accent: "blue",
    symbol: "⊟",
  },
  {
    title: "ESP32 Automation Controller",
    description:
      "Custom automation controller with wireless OTA updates, I2C sensor bus, PWM motor control, and a web-based configuration dashboard.",
    tech: ["ESP32", "C++", "MQTT", "PWM"],
    category: "Embedded",
    status: "Completed",
    accent: "purple",
    symbol: "◈",
  },
  {
    title: "PLC Automation Interface",
    description:
      "CODESYS-based PLC program with HMI interface for industrial conveyor belt control using IEC 61131-3 ladder logic and SCADA concepts.",
    tech: ["CODESYS", "PLC", "IEC 61131-3", "SCADA"],
    category: "Automation",
    status: "Completed",
    accent: "blue",
    symbol: "⊞",
  },
  {
    title: "TinyML Gesture Recognition",
    description:
      "IMU-based gesture recognition model trained and deployed on Arduino Nano 33 BLE using TensorFlow Lite for embedded inference.",
    tech: ["TinyML", "TF Lite", "Arduino", "C++"],
    category: "Edge AI",
    status: "Prototype",
    accent: "purple",
    symbol: "◎",
  },
];

const statusStyle: Record<string, string> = {
  Completed: "text-emerald-400/80 bg-emerald-400/6 border border-emerald-400/18",
  "In Progress": "text-blue-400/80 bg-blue-400/6 border border-blue-400/18",
  Prototype: "text-amber-400/80 bg-amber-400/6 border border-amber-400/18",
};

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  const isBlue = project.accent === "blue";
  const glowColor = isBlue
    ? "rgba(59,130,246,0.14)"
    : "rgba(139,92,246,0.14)";
  const accentLine = isBlue
    ? "linear-gradient(90deg, transparent, rgba(59,130,246,0.5), transparent)"
    : "linear-gradient(90deg, transparent, rgba(139,92,246,0.5), transparent)";

  return (
    <motion.div variants={fadeInUp}>
      <TiltCard
        className="relative flex flex-col rounded-2xl border border-white/[0.07] bg-white/[0.025] overflow-hidden transition-colors duration-300 hover:border-white/[0.11] h-full"
        glowColor={glowColor}
        intensity={5}
      >
        {/* Image area */}
        <div className="relative h-44 overflow-hidden flex items-center justify-center bg-white/[0.01]">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
              `,
              backgroundSize: "28px 28px",
            }}
          />
          <motion.span
            className="text-5xl select-none transition-opacity duration-500"
            style={{ color: isBlue ? "rgba(96,165,250,0.2)" : "rgba(167,139,250,0.2)" }}
            whileHover={{ scale: 1.06, opacity: 0.32 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {project.symbol}
          </motion.span>

          <div className="absolute top-3.5 right-3.5">
            <span className={`text-[10px] font-medium px-2.5 py-1 rounded-full ${statusStyle[project.status]}`}>
              {project.status}
            </span>
          </div>
          <div className="absolute top-3.5 left-3.5">
            <span className="text-[10px] text-white/22 tracking-[0.15em] uppercase font-mono">
              {project.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-6 space-y-4">
          <div>
            <h3 className="text-[14px] font-semibold text-white/86 leading-snug">
              {project.title}
            </h3>
            <p className="mt-2 text-[12px] text-white/36 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.035] text-white/35 border border-white/[0.06] font-mono"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex gap-4 mt-auto pt-1">
            <button
              data-hover
              className="text-[11px] text-white/30 hover:text-white/65 transition-colors duration-200 flex items-center gap-1"
            >
              GitHub <span className="text-[9px]">↗</span>
            </button>
            <button
              data-hover
              className="text-[11px] text-white/30 hover:text-white/65 transition-colors duration-200 flex items-center gap-1"
            >
              Details <span className="text-[9px]">→</span>
            </button>
          </div>
        </div>

        {/* Bottom accent line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: accentLine }}
        />
      </TiltCard>
    </motion.div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-32 px-6 lg:px-8 overflow-hidden">
      <div
        className="absolute inset-y-0 left-1/4 w-[700px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(59,130,246,0.035) 0%, transparent 70%)",
          filter: "blur(60px)",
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
              Projects
            </span>
            <h2 className="mt-3 text-4xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-tight">
              Things I&apos;ve built
            </h2>
            <p className="mt-4 text-white/32 text-[1.05rem] leading-relaxed">
              Engineering projects spanning robotics, edge AI, embedded systems,
              and industrial automation.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
