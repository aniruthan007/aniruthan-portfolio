"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorState = "default" | "hover" | "text" | "hidden";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState<CursorState>("default");

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);

  // Dot — snaps immediately
  const dotX = useSpring(cursorX, { stiffness: 600, damping: 38 });
  const dotY = useSpring(cursorY, { stiffness: 600, damping: 38 });

  // Ring — lags behind with spring
  const ringX = useSpring(cursorX, { stiffness: 110, damping: 19 });
  const ringY = useSpring(cursorY, { stiffness: 110, damping: 19 });

  // Halo — very slow trail for atmosphere
  const haloX = useSpring(cursorX, { stiffness: 55, damping: 14 });
  const haloY = useSpring(cursorY, { stiffness: 55, damping: 14 });


  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);
    };

    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);

    const checkTarget = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isText =
        target.matches("p, h1, h2, h3, h4, h5, h6, span, label") &&
        !target.closest("a, button, [data-hover], [data-magnetic]");

      const isHover =
        !!target.closest("a, button, [data-hover], [data-magnetic]");

      if (isHover) setState("hover");
      else if (isText) setState("text");
      else setState("default");
    };

    window.addEventListener("mouseover", checkTarget, { passive: true });

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", checkTarget);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  const isHover = state === "hover";
  const isText = state === "text";

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Atmosphere halo */}
      <motion.div
        className="absolute top-0 left-0"
        style={{ x: haloX, y: haloY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full"
          animate={{
            width: isHover ? 80 : 44,
            height: isHover ? 80 : 44,
            opacity: isHover ? 0.12 : 0.06,
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background:
              "radial-gradient(circle, rgba(59,130,246,1) 0%, transparent 70%)",
            filter: "blur(12px)",
          }}
        />
      </motion.div>

      {/* Ring */}
      <motion.div
        className="absolute top-0 left-0"
        style={{ x: ringX, y: ringY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.25 }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2"
          animate={{
            width: isHover ? 42 : isText ? 3 : 28,
            height: isHover ? 42 : isText ? 32 : 28,
            borderRadius: isText ? "2px" : "50%",
            borderColor: isHover
              ? "rgba(96,165,250,0.7)"
              : "rgba(255,255,255,0.22)",
            borderWidth: isHover ? 1 : 1,
          }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{
            border: "1px solid rgba(255,255,255,0.22)",
            boxShadow: isHover
              ? "0 0 16px rgba(59,130,246,0.18)"
              : "none",
          }}
        />
      </motion.div>

      {/* Dot */}
      <motion.div
        className="absolute top-0 left-0"
        style={{ x: dotX, y: dotY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full"
          animate={{
            width: isHover ? 5 : 4,
            height: isHover ? 5 : 4,
            backgroundColor: isHover
              ? "rgba(96,165,250,1)"
              : "rgba(255,255,255,0.9)",
          }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
    </div>
  );
}
