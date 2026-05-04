"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Sparkles,
  Wand2,
  Layers,
  Zap,
  Palette,
  MousePointer2,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Mesh Gradients",
    body: "Living color fields that evolve in real time. Drop them in as a background or weave them into your UI.",
  },
  {
    icon: Wand2,
    title: "Pulsing Borders",
    body: "Energy-rich rings, smoke, and spots — fully tunable with a handful of intuitive shader parameters.",
  },
  {
    icon: Layers,
    title: "Composable Layers",
    body: "Stack shaders, blend modes and SVG filters to craft signatures no one else has.",
  },
  {
    icon: Zap,
    title: "GPU Accelerated",
    body: "Built on WebGL. Buttery 60fps motion, even on modest hardware, with sensible fallbacks.",
  },
  {
    icon: Palette,
    title: "Brand-Native Palettes",
    body: "Pass any colors. Shaders adapt their motion and lighting to the mood of your brand.",
  },
  {
    icon: MousePointer2,
    title: "Interactive by default",
    body: "Hover, tilt and scroll wired through Framer Motion — every pixel responds.",
  },
];

const card = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const glowY2 = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section
      ref={ref}
      id="features"
      className="relative bg-black text-white py-32 px-6 overflow-hidden grain"
    >
      {/* Ambient glow */}
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full opacity-30 blur-3xl"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, rgba(6,182,212,0.4), transparent 60%)",
          }}
        />
      </motion.div>
      <motion.div
        style={{ y: glowY2 }}
        className="pointer-events-none absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(249,115,22,0.5), transparent 60%)",
          }}
        />
      </motion.div>

      <div className="relative max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <motion.span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs uppercase tracking-[0.2em] text-white/70 mb-6"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(6,182,212,0.7)]" />
            Features
          </motion.span>
          <motion.h2
            className="text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            A toolkit for{" "}
            <span
              className="italic font-light"
              style={{
                background:
                  "linear-gradient(135deg, #06b6d4 0%, #ffffff 50%, #f97316 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                paddingRight: "0.1em",
              }}
            >
              luminous
            </span>{" "}
            interfaces.
          </motion.h2>
          <motion.p
            className="mt-6 text-lg text-white/60 max-w-2xl leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Every primitive is designed to coexist. Drop shaders into hero
            sections, wrap them around buttons, or let them carry an entire
            page — they stay performant, accessible and on-brand.
          </motion.p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] rounded-3xl overflow-hidden border border-white/10">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                custom={i}
                variants={card}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
                className="group relative bg-black p-8 md:p-10 transition-colors duration-300 hover:bg-gradient-to-br hover:from-cyan-950/40 hover:to-orange-950/30"
              >
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center mb-6 group-hover:border-cyan-400/40 transition-colors">
                    <Icon className="w-5 h-5 text-cyan-300 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 tracking-tight">
                    {f.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed text-sm">
                    {f.body}
                  </p>
                </div>
                <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
