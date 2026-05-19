"use client";

import { useRef, ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
  glowColor?: string;
  style?: React.CSSProperties;
}

export function TiltCard({
  children,
  className = "",
  intensity = 6,
  glowColor = "rgba(59,130,246,0.13)",
  style,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const springX = useSpring(mouseX, { stiffness: 240, damping: 26 });
  const springY = useSpring(mouseY, { stiffness: 240, damping: 26 });
  const glowSpringX = useSpring(glowX, { stiffness: 180, damping: 22 });
  const glowSpringY = useSpring(glowY, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(springY, [-1, 1], [intensity, -intensity]);
  const rotateY = useTransform(springX, [-1, 1], [-intensity, intensity]);

  const background = useMotionTemplate`radial-gradient(circle at ${glowSpringX}% ${glowSpringY}%, ${glowColor}, transparent 68%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(nx);
    mouseY.set(ny);
    glowX.set(((e.clientX - rect.left) / rect.width) * 100);
    glowY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 900,
        ...style,
      }}
      className={`group ${className}`}
    >
      {/* Cursor-following glow overlay */}
      <motion.div
        className="absolute inset-0 rounded-[inherit] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-[1]"
        style={{ background }}
      />
      <div className="relative z-[2]" style={{ transform: "translateZ(6px)" }}>
        {children}
      </div>
    </motion.div>
  );
}
