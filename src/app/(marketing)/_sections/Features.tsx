"use client";

import {
  Zap,
  Sparkles,
  Target,
  BarChart3,
  Users,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const FeaturesSection = () => {
  const features: Feature[] = [
    {
      icon: Zap,
      title: "Algorithmic Precision",
      description:
        "We've optimized hiring complexity from O(n²) to O(log n). What used to take weeks now takes days.",
    },
    {
      icon: Target,
      title: "Elite Candidate Curation",
      description:
        "Our AI-driven screening engine filters through thousands of profiles to bring you only the most elite candidates.",
    },
    {
      icon: Users,
      title: "Human-AI Synergy",
      description:
        "Combines AI speed with human judgment to deliver accurate, context-aware hiring decisions.",
    },
    {
      icon: BarChart3,
      title: "Predictive Analytics",
      description:
        "Anticipate hiring needs and candidate behavior before they even hit the market.",
    },
    {
      icon: ShieldCheck,
      title: "Verified Networks",
      description:
        "Access exclusive talent pools from top-tier partner HRs and verified industry networks.",
    },
    {
      icon: Sparkles,
      title: "Passive Revenue",
      description:
        "Turn unused shortlisted candidates into future hiring value by referring them to relevant openings across our partner network.",
    },
  ];

  return (
    <section
      id="features"
      className="py-10 sm:py-10 lg:py-20  relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-24 lg:mb-32">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-6 sm:mb-8"
          >
            Capabilities
          </motion.div>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-6 sm:mb-8 leading-tight tracking-tight"
          >
            Engineered for{" "}
            <span className="text-primary italic">Exponential</span> Growth.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-medium"
          >
            We don't just fill roles. We optimize the entire human capital
            pipeline using cutting-edge AI orchestration.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group p-6 sm:p-8 lg:p-10 bg-gray-50/60 rounded-2xl lg:rounded-[2rem] border border-black/5 transition-all duration-500 hover:bg-white hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:border-primary/20"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl bg-white text-primary mb-6 sm:mb-8 transition-all duration-500 group-hover:bg-primary group-hover:text-white shadow-sm border border-black/5">
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
                </div>

                <h3 className="text-lg sm:text-xl lg:text-2xl font-black mb-3 sm:mb-4 group-hover:text-primary transition-colors duration-300 tracking-tight">
                  {feature.title}
                </h3>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-medium group-hover:text-foreground transition-colors duration-300">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
