"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "$0",
    cadence: "forever",
    blurb: "Everything you need to ship your first shader-powered page.",
    features: [
      "MeshGradient & PulsingBorder",
      "Unlimited personal projects",
      "Community support",
      "MIT licensed components",
    ],
    cta: "Start free",
    highlight: false,
  },
  {
    name: "Studio",
    price: "$24",
    cadence: "/month",
    blurb: "For teams shipping interfaces that need to feel alive.",
    features: [
      "All Starter features",
      "Premium shader presets",
      "Figma + token export",
      "Priority Discord support",
      "Commercial license",
    ],
    cta: "Get Studio",
    highlight: true,
  },
  {
    name: "Atelier",
    price: "Custom",
    cadence: "",
    blurb: "Tailored shaders, brand systems and on-call performance work.",
    features: [
      "Bespoke shader development",
      "Dedicated engineer",
      "Brand-mapped palettes",
      "SLA & private channel",
    ],
    cta: "Talk to us",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative bg-black text-white py-32 px-6 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs uppercase tracking-[0.2em] text-white/70 mb-6"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.7)]" />
            Pricing
          </motion.span>
          <motion.h2
            className="text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Plans built for{" "}
            <span className="italic font-light text-white/80">makers</span>.
          </motion.h2>
          <motion.p
            className="mt-5 text-white/60 leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Start free, scale as your interfaces get more ambitious. No usage
            tracking. No surprise bills.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 md:p-10 border transition-all ${
                t.highlight
                  ? "border-transparent bg-gradient-to-b from-cyan-500/10 to-orange-500/10"
                  : "border-white/10 bg-white/[0.02] hover:bg-white/[0.04]"
              }`}
            >
              {t.highlight && (
                <div className="absolute inset-0 rounded-3xl pointer-events-none">
                  <div className="absolute inset-0 rounded-3xl p-px bg-gradient-to-b from-cyan-400/60 via-white/20 to-orange-400/60">
                    <div className="w-full h-full rounded-3xl bg-black/80" />
                  </div>
                </div>
              )}
              <div className="relative">
                {t.highlight && (
                  <div className="inline-block text-[10px] uppercase tracking-[0.25em] text-cyan-300 mb-4 px-3 py-1 rounded-full border border-cyan-400/30 bg-cyan-400/10">
                    Most popular
                  </div>
                )}
                <h3 className="text-xl font-semibold tracking-tight mb-2">
                  {t.name}
                </h3>
                <p className="text-white/60 text-sm mb-6 min-h-[2.5rem]">
                  {t.blurb}
                </p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-5xl font-bold tracking-tight">
                    {t.price}
                  </span>
                  <span className="text-white/50 text-sm">{t.cadence}</span>
                </div>
                <ul className="space-y-3 mb-10">
                  {t.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-white/80"
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                          t.highlight
                            ? "bg-gradient-to-br from-cyan-400 to-orange-400 text-black"
                            : "bg-white/10 text-white"
                        }`}
                      >
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    t.highlight
                      ? "bg-gradient-to-r from-cyan-500 to-orange-500 text-white hover:from-cyan-400 hover:to-orange-400 shadow-lg"
                      : "bg-white/5 border border-white/15 text-white hover:bg-white/10"
                  }`}
                >
                  {t.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
