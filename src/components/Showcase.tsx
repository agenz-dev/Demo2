"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MeshGradient, PulsingBorder } from "@paper-design/shaders-react";
import LazyInView from "./LazyInView";

export default function Showcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bigShift = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const tileShiftA = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const tileShiftB = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <section
      ref={ref}
      id="showcase"
      className="relative bg-black text-white py-32 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div className="max-w-2xl">
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs uppercase tracking-[0.2em] text-white/70 mb-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shadow-[0_0_10px_2px_rgba(249,115,22,0.7)]" />
              Showcase
            </motion.span>
            <motion.h2
              className="text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              Surfaces that{" "}
              <span className="font-black drop-shadow-2xl">breathe</span>.
            </motion.h2>
          </div>
          <motion.p
            className="text-white/60 max-w-md leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A taste of what production shaders look like, composed with a few
            lines of code and a couple of color stops.
          </motion.p>
        </div>

        <div className="grid grid-cols-12 grid-rows-6 gap-4 h-[680px] md:h-[720px]">
          {/* Big tile */}
          <motion.div
            className="col-span-12 md:col-span-7 row-span-4 relative rounded-3xl overflow-hidden border border-white/10"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <motion.div className="absolute inset-0" style={{ y: bigShift }}>
              <LazyInView className="absolute inset-0">
                <MeshGradient
                  className="absolute inset-0 w-full h-full"
                  colors={["#000000", "#06b6d4", "#0e7490", "#f97316"]}
                  speed={0.4}
                />
              </LazyInView>
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 md:p-10 z-10">
              <div className="text-xs uppercase tracking-[0.25em] text-cyan-300/90 mb-3">
                MeshGradient
              </div>
              <h3 className="text-3xl md:text-4xl font-semibold tracking-tight mb-2">
                Living gradients, infinite moods.
              </h3>
              <p className="text-white/70 max-w-md text-sm">
                Pass an array of colors and a speed. Watch them breathe.
              </p>
            </div>
          </motion.div>

          {/* Pulsing tile */}
          <motion.div
            className="col-span-12 md:col-span-5 row-span-4 relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-zinc-950 to-black flex items-center justify-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="relative w-56 h-56 flex items-center justify-center">
              <LazyInView>
                <PulsingBorder
                  colors={["#06b6d4", "#0891b2", "#f97316", "#FFD700", "#ffffff"]}
                  colorBack="#00000000"
                  speed={1.2}
                  roundness={1}
                  thickness={0.08}
                  softness={0.3}
                  intensity={6}
                  spots={5}
                  spotSize={0.12}
                  pulse={0.15}
                  smoke={0.6}
                  smokeSize={4}
                  scale={0.7}
                  rotation={0}
                  style={{
                    width: "200px",
                    height: "200px",
                    borderRadius: "50%",
                  }}
                />
              </LazyInView>
            </div>
            <div className="absolute top-6 left-6 text-xs uppercase tracking-[0.25em] text-orange-300/90">
              PulsingBorder
            </div>
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-2xl font-semibold tracking-tight">
                Soft, smoky, alive.
              </h3>
              <p className="text-white/60 text-sm mt-1">
                The status indicator you didn&apos;t know your product needed.
              </p>
            </div>
          </motion.div>

          {/* Small tiles */}
          <motion.div
            className="col-span-6 md:col-span-4 row-span-2 relative rounded-3xl overflow-hidden border border-white/10"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <motion.div className="absolute inset-0" style={{ y: tileShiftA }}>
              <LazyInView className="absolute inset-0">
                <MeshGradient
                  className="absolute inset-0 w-full h-full"
                  colors={["#000000", "#f97316", "#7c2d12"]}
                  speed={0.25}
                />
              </LazyInView>
            </motion.div>
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute bottom-0 p-6 z-10">
              <div className="text-[10px] uppercase tracking-[0.25em] text-orange-300/90 mb-1">
                Ember
              </div>
              <div className="text-lg font-medium">Warm-blooded UI.</div>
            </div>
          </motion.div>

          <motion.div
            className="col-span-6 md:col-span-4 row-span-2 relative rounded-3xl overflow-hidden border border-white/10"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <motion.div className="absolute inset-0" style={{ y: tileShiftB }}>
              <LazyInView className="absolute inset-0">
                <MeshGradient
                  className="absolute inset-0 w-full h-full"
                  colors={["#000000", "#06b6d4", "#0e7490", "#022c43"]}
                  speed={0.5}
                />
              </LazyInView>
            </motion.div>
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute bottom-0 p-6 z-10">
              <div className="text-[10px] uppercase tracking-[0.25em] text-cyan-300/90 mb-1">
                Aurora
              </div>
              <div className="text-lg font-medium">Wireframe pulses.</div>
            </div>
          </motion.div>

          <motion.div
            className="col-span-12 md:col-span-4 row-span-2 relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-cyan-950/40 to-black p-6 flex flex-col justify-between"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            <div className="text-[10px] uppercase tracking-[0.25em] text-white/60">
              Stat
            </div>
            <div>
              <div className="text-5xl font-bold tracking-tight">60fps</div>
              <p className="text-white/60 text-sm mt-2">
                Buttery animations on entry-level laptops, phones and beyond.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
