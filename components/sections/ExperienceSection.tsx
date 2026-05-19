"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { TiltCard } from "@/components/ui/TiltCard";

const experiences = [
  {
    org: "Yuvenza Club — Design Wing",
    role: "Lead Designer & Technical Member",
    period: "2023 — Present",
    description:
      "Leading design systems and visual communication for the engineering club. Creating technical graphics, presentation materials, and digital assets while contributing to engineering initiatives.",
    tags: ["Visual Identity", "Technical Illustration", "Presentation Design", "Team Collaboration"],
    accent: "purple",
  },
  {
    org: "Self-Directed Engineering",
    role: "Robotics & Embedded Systems",
    period: "2022 — Present",
    description:
      "Independent exploration of robotics, embedded Linux, and edge AI systems. Built and tested projects ranging from ROS2-based robots to ESP32 automation controllers and IoT sensor networks.",
    tags: ["ROS2 Navigation", "Edge AI", "IoT Systems", "Embedded Linux"],
    accent: "blue",
  },
  {
    org: "Mechatronics Engineering",
    role: "Engineering Student",
    period: "2022 — Present",
    description:
      "Pursuing mechatronics engineering with focus on control systems, robotics, and automation. Applying classroom theory to hands-on hardware experiments, design challenges, and real projects.",
    tags: ["Control Systems", "Mechanical Design", "Electronics", "Programming"],
    accent: "purple",
  },
];

function ExperienceCard({ exp, index }: { exp: (typeof experiences)[0]; index: number }) {
  const isBlue = exp.accent === "blue";
  const barColor = isBlue
    ? "linear-gradient(180deg, rgba(59,130,246,0.6), rgba(59,130,246,0.08))"
    : "linear-gradient(180deg, rgba(139,92,246,0.6), rgba(139,92,246,0.08))";
  const roleColor = isBlue ? "#93c5fd" : "#c4b5fd";

  return (
    <motion.div variants={fadeInUp}>
      <TiltCard
        className="relative rounded-2xl border border-white/[0.07] bg-white/[0.022] hover:border-white/[0.1] transition-colors duration-300 overflow-hidden p-6 lg:p-8"
        glowColor={
          isBlue
            ? "rgba(59,130,246,0.08)"
            : "rgba(139,92,246,0.08)"
        }
        intensity={3}
      >
        {/* Left accent bar */}
        <div
          className="absolute left-0 top-5 bottom-5 w-[2px] rounded-r-full"
          style={{ background: barColor }}
        />

        {/* Index tag */}
        <div className="absolute top-5 right-6">
          <span className="text-[10px] text-white/18 font-mono">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="grid lg:grid-cols-[1fr_auto] gap-6 items-start">
          <div className="space-y-4">
            <div>
              <h3 className="text-[14px] font-semibold text-white/85">{exp.org}</h3>
              <p className="text-[12px] mt-1 font-mono" style={{ color: roleColor }}>
                {exp.role}
              </p>
            </div>

            <p className="text-[12px] text-white/34 leading-relaxed">
              {exp.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] px-2.5 py-1 rounded-full bg-white/[0.035] text-white/35 border border-white/[0.06]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:pt-0.5">
            <span className="text-[11px] text-white/22 font-mono whitespace-nowrap">
              {exp.period}
            </span>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-32 px-6 lg:px-8 overflow-hidden">
      <div
        className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)",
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
              Experience
            </span>
            <h2 className="mt-3 text-4xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-tight">
              Building track record
            </h2>
            <p className="mt-4 text-white/32 text-[1.05rem] leading-relaxed">
              Where I&apos;ve applied engineering across organizations and personal projects.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-4"
          >
            {experiences.map((exp, i) => (
              <ExperienceCard key={exp.org} exp={exp} index={i} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
