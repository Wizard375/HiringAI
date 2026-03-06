"use client";

import { IndianRupee, Wallet2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const RevenueSection = () => {
  const benefits: Benefit[] = [
    {
      icon: Wallet2,
      title: "Candidate Reallocation Engine",
      description:
        "Convert rejected or unused candidates into a profit stream via our exclusive recruiter referral network.",
    },
    {
      icon: IndianRupee,
      title: "Career Readiness Insights",
      description:
        "Provide candidates with personalized, AI-driven feedback highlighting skill gaps and role readiness.",
    },
  ];

  const activities = [
    { name: "Rahul S.", income: "+ ₹12,500", status: "Placed at Tech Corp" },
    { name: "Ananya M.", income: "+ ₹15,000", status: "Placed at FinNext" },
  ];

  return (
    <section className="py-10 sm:py-10 lg:py-20 relative overflow-hidden bg-gray-50/50">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            {/* LEFT COLUMN */}
            <div className="space-y-8 sm:space-y-10 lg:space-y-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-6 sm:mb-8">
                  Monetization
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-6 sm:mb-8 leading-tight tracking-tight">
                  Turn Your Database into <br />
                  <span className="text-primary italic">Recurring Assets.</span>
                </h2>

                <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed font-medium max-w-xl">
                  Most recruiters leave money on the table. Hiring Bazaar
                  ensures every candidate interaction delivers measurable
                  long-term economic value.
                </p>
              </motion.div>

              {/* BENEFITS */}
              <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;

                  return (
                    <motion.div
                      key={benefit.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="space-y-4 sm:space-y-6"
                    >
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white border border-black/5 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300 shadow-sm">
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                      </div>

                      <h4 className="text-lg sm:text-xl lg:text-2xl font-black tracking-tight">
                        {benefit.title}
                      </h4>

                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-medium">
                        {benefit.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="pt-6 sm:pt-8"
              >
                <Link href="/signup">
                  <button
                    data-cursor="invert"
                    className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 rounded-2xl bg-primary text-primary-foreground font-bold tracking-tight hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-[0_20px_40px_rgba(34,197,94,0.2)] flex items-center justify-center gap-3 text-base sm:text-lg"
                  >
                    Start Earning Passive Income
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
              </motion.div>
            </div>

            {/* RIGHT COLUMN */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative mt-12 lg:mt-0"
            >
              <div className="absolute -inset-6 sm:-inset-10 bg-primary/10 rounded-full blur-[80px] sm:blur-[100px] -z-10" />

              <div className="bg-white border border-black/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 shadow-[0_30px_80px_rgba(0,0,0,0.12)] overflow-hidden">
                {/* HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-black/5 pb-6 sm:pb-8 gap-4">
                  <div>
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-black tracking-tight">
                      Revenue Dashboard
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                      Portfolio Snapshot
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-primary tracking-tight">
                      ₹4,28,500
                    </div>
                    <div className="text-xs sm:text-sm text-primary/60 font-bold uppercase tracking-widest">
                      Total Earned
                    </div>
                  </div>
                </div>

                {/* STATS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
                  {[
                    {
                      label: "Referrals",
                      value: "124",
                      width: "85%",
                      color: "bg-primary",
                    },
                    {
                      label: "Placements",
                      value: "18",
                      width: "60%",
                      color: "bg-black/40",
                    },
                  ].map((stat, i) => (
                    <div
                      key={i}
                      className="p-5 sm:p-6 rounded-2xl bg-gray-50 border border-black/5"
                    >
                      <p className="text-xs text-muted-foreground font-black tracking-widest uppercase mb-3">
                        {stat.label}
                      </p>
                      <div className="text-2xl sm:text-3xl font-black tracking-tight">
                        {stat.value}
                      </div>
                      <div className="h-2 w-full bg-black/5 rounded-full mt-4 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: stat.width }}
                          transition={{ duration: 1.5 }}
                          className={`h-full ${stat.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* ACTIVITY */}
                <div className="space-y-3 sm:space-y-4 mt-6 sm:mt-8">
                  {activities.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 sm:p-6 rounded-xl bg-gray-50/50 border border-black/5"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center text-xs font-black text-primary">
                          {item.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm sm:text-base font-black tracking-tight">
                            {item.name}
                          </p>
                          <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                            {item.status}
                          </p>
                        </div>
                      </div>

                      <div className="text-base sm:text-lg font-black text-primary tracking-tight">
                        {item.income}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RevenueSection;
