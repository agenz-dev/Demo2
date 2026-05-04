"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MeshGradient } from "@paper-design/shaders-react";
import LazyInView from "./LazyInView";

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 0.96]);
  const y = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section ref={ref} className="relative bg-black text-white py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="relative rounded-[2rem] overflow-hidden border border-white/10"
          style={{ scale, y }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div className="absolute inset-0" style={{ y: bgY }}>
            <LazyInView className="absolute inset-0">
              <MeshGradient
                className="absolute inset-0 w-full h-full"
                colors={["#000000", "#06b6d4", "#0891b2", "#f97316", "#000000"]}
                speed={0.35}
              />
            </LazyInView>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/40" />
          <div className="relative px-8 py-20 md:py-28 md:px-16 text-center">
            <motion.h2
              className="text-4xl md:text-7xl font-bold leading-[1.02] tracking-tight max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Ready to make pixels{" "}
              <span className="italic font-light text-white/90">glow?</span>
            </motion.h2>
            <motion.p
              className="mt-6 text-lg text-white/75 max-w-xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Install in seconds. Customize forever. Your next interface is
              waiting.
            </motion.p>
            <motion.div
              className="mt-10 flex items-center justify-center gap-4 flex-wrap"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full bg-white text-black font-semibold text-sm shadow-xl hover:bg-white/90 transition-colors"
              >
                Get started free
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full border border-white/30 backdrop-blur-sm text-white font-medium text-sm hover:bg-white/10 transition-colors"
              >
                Read the docs
              </motion.a>
            </motion.div>
            <div className="mt-10 text-xs text-white/50">
              No credit card. MIT licensed core. Built on WebGL.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
