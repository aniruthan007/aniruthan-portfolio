"use client";

import { useRef, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  as?: "a" | "button" | "div";
  href?: string;
  onClick?: React.MouseEventHandler;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.38,
  as: Tag = "div",
  href,
  onClick,
  type,
  disabled,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 380, damping: 32 });
  const sy = useSpring(y, { stiffness: 380, damping: 32 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy, display: "inline-flex" }}
      data-magnetic
    >
      {Tag === "a" ? (
        <a href={href} className={className} onClick={onClick}>
          {children}
        </a>
      ) : Tag === "button" ? (
        <button
          type={type ?? "button"}
          className={className}
          onClick={onClick}
          disabled={disabled}
        >
          {children}
        </button>
      ) : (
        <div className={className} onClick={onClick}>
          {children}
        </div>
      )}
    </motion.div>
  );
}
