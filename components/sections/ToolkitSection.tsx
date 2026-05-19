"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const categories = [
  {
    name: "Embedded Systems",
    items: ["Raspberry Pi 4", "ESP32", "Arduino", "GPIO", "PWM", "I2C", "SPI"],
    accent: "blue",
  },
  {
    name: "Programming",
    items: ["Python", "C/C++", "Bash"],
    accent: "purple",
  },
  {
    name: "Robotics",
    items: ["ROS2 Humble", "MoveIt2", "OpenCV", "YOLOv8", "SLAM"],
    accent: "blue",
  },
  {
    name: "Industrial IoT",
    items: ["MQTT", "Node-RED", "OPC-UA", "Modbus", "LoRaWAN"],
    accent: "purple",
  },
  {
    name: "AI / ML",
    items: ["TensorFlow Lite", "ONNX", "Edge AI", "TinyML"],
    accent: "blue",
  },
  {
    name: "Automation",
    items: ["PLC Programming", "IEC 61131-3", "CODESYS", "SCADA Concepts"],
    accent: "purple",
  },
  {
    name: "Hardware",
    items: ["Servo control", "Stepper motor control", "Sensor integration", "PCB reading"],
    accent: "blue",
  },
  {
    name: "Tools",
    items: ["Git", "Linux", "VS Code", "Fritzing", "MATLAB"],
    accent: "purple",
  },
];

function Panel({
  category,
  isOpen,
  onToggle,
}: {
  category: (typeof categories)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const isBlue = category.accent === "blue";
  const tagClass = isBlue
    ? "bg-blue-500/[0.08] text-blue-300/75 border border-blue-500/18 font-mono"
    : "bg-violet-500/[0.08] text-violet-300/75 border border-violet-500/18 font-mono";
  const activeBorder = isBlue ? "rgba(59,130,246,0.28)" : "rgba(139,92,246,0.28)";
  const activeBg = isBlue ? "rgba(59,130,246,0.035)" : "rgba(139,92,246,0.035)";
  const openColor = isBlue ? "#93c5fd" : "#c4b5fd";

  return (
    <div
      className="rounded-2xl border overflow-hidden transition-all duration-350"
      style={{
        borderColor: isOpen ? activeBorder : "rgba(255,255,255,0.07)",
        backgroundColor: isOpen ? activeBg : "rgba(255,255,255,0.015)",
      }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-white/[0.01] transition-colors duration-200"
        data-hover
      >
        <span
          className="text-[13px] font-semibold transition-colors duration-250"
          style={{ color: isOpen ? openColor : "rgba(255,255,255,0.45)" }}
        >
          {category.name}
        </span>
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-white/22 font-mono">
            {category.items.length}
          </span>
          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="text-white/30 text-base leading-none"
          >
            +
          </motion.div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5">
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium ${tagClass}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ToolkitSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="toolkit" className="relative py-32 px-6 lg:px-8 overflow-hidden">
      <div
        className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.045) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-12"
        >
          <motion.div variants={fadeInUp} className="max-w-2xl">
            <span className="text-[11px] font-medium text-blue-400/80 tracking-[0.2em] uppercase font-mono">
              Toolkit
            </span>
            <h2 className="mt-3 text-4xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-tight">
              Technology stack
            </h2>
            <p className="mt-4 text-white/32 text-[1.05rem] leading-relaxed">
              Languages, frameworks, and tools across every domain I work in.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid lg:grid-cols-2 gap-3"
          >
            {categories.map((cat, i) => (
              <motion.div key={cat.name} variants={fadeInUp}>
                <Panel
                  category={cat}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
