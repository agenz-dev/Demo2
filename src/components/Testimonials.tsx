"use client";
import { motion } from "framer-motion";

const quotes = [
  {
    quote:
      "We replaced three static hero illustrations with one MeshGradient and our bounce rate dropped 18%. People just sit there and watch it.",
    name: "Maya Okafor",
    role: "Design Lead, Lumen",
  },
  {
    quote:
      "Paper Shaders gave our product the kind of soul we couldn't fake with CSS. Performance is unreal.",
    name: "Theo Lindqvist",
    role: "Co-founder, Drift Studio",
  },
  {
    quote:
      "I wired up a PulsingBorder around our AI voice indicator on a Sunday. It shipped to a million users on Monday.",
    name: "Priya Raman",
    role: "Staff Engineer, Northwind",
  },
  {
    quote:
      "Finally, motion that feels like cinema instead of a marketing site. Our brand looks ten years ahead.",
    name: "Jules Caron",
    role: "Creative Director, Atlas",
  },
];

const logos = ["Lumen", "Drift", "Northwind", "Atlas", "Polymath", "Halcyon"];

export default function Testimonials() {
  return (
    <section className="relative bg-black text-white py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs uppercase tracking-[0.2em] text-white/70 mb-6"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(6,182,212,0.7)]" />
            Loved by builders
          </motion.span>
          <motion.h2
            className="text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Teams that{" "}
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
              shipped
            </span>{" "}
            with Paper.
          </motion.h2>
        </div>

        {/* Logo strip — infinite marquee */}
        <motion.div
          className="relative py-8 mb-16 border-y border-white/10 overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-10" />
          <motion.div
            className="flex gap-16 whitespace-nowrap will-change-transform"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 28,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            {[...logos, ...logos, ...logos].map((l, i) => (
              <span
                key={`${l}-${i}`}
                className="text-white/40 hover:text-white/80 transition-colors text-2xl font-semibold tracking-wider shrink-0"
                style={{ fontVariant: "small-caps" }}
              >
                {l}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quotes.map((q, i) => (
            <motion.figure
              key={q.name}
              className="relative rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-10 hover:bg-white/[0.04] transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <div
                className="text-5xl leading-none mb-4 font-serif"
                style={{
                  background:
                    "linear-gradient(135deg, #06b6d4, #f97316)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                &ldquo;
              </div>
              <blockquote className="text-lg md:text-xl text-white/85 leading-relaxed mb-6 font-light">
                {q.quote}
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-orange-400" />
                <div>
                  <div className="text-sm font-medium">{q.name}</div>
                  <div className="text-xs text-white/50">{q.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
