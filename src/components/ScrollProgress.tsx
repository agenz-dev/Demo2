"use client";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    mass: 0.2,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, #06b6d4 0%, #ffffff 50%, #f97316 100%)",
        boxShadow: "0 0 12px rgba(6,182,212,0.6)",
      }}
    />
  );
}
