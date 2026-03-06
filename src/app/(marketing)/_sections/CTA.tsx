"use client";

import Link from "next/link";
import { ArrowRight, Zap, Shield, IndianRupee, Globe } from "lucide-react";
import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section className="py-10 sm:py-10 lg:py-20 relative  overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full blur-[100px] sm:blur-[140px] -z-10" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
        <div className="max-w-4xl lg:max-w-5xl mx-auto space-y-10 sm:space-y-14 lg:space-y-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] sm:text-sm font-black tracking-widest uppercase"
          >
            Ready to Evolve?
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight tracking-tight"
          >
            The Future{" "}
            <span className="text-primary italic">Doesn't Wait.</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-medium"
          >
            Stop wasting months on manual screening. Join the elite companies
            optimizing their human capital.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="pt-6 sm:pt-10 flex flex-col items-center gap-6 sm:gap-8"
          >
            <Link href="/signup">
              <button
                data-cursor="invert"
                className="w-full sm:w-auto px-8 sm:px-12 lg:px-16 h-14 sm:h-16 lg:h-20 rounded-2xl sm:rounded-[2rem] text-base sm:text-lg lg:text-2xl font-black tracking-tight bg-primary text-primary-foreground shadow-[0_20px_40px_rgba(34,197,94,0.25)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                Get Started Now
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-8 lg:h-8" />
              </button>
            </Link>

            <p className="text-[10px] sm:text-xs font-black text-muted-foreground tracking-widest uppercase">
              No Credit Card Required • Instant Setup
            </p>
          </motion.div>

          {/* Feature Icons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 pt-10 sm:pt-14 border-t border-black/5">
            {[
              { icon: Globe, label: "Global Network" },
              { icon: Shield, label: "AI Verified" },
              { icon: Zap, label: "Flash Fast" },
              { icon: IndianRupee, label: "Passive ROI" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="space-y-3 sm:space-y-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  </div>
                  <p className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
