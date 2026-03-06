"use client";

import { motion } from "framer-motion";
import { Zap, Users, PieChart, Search } from "lucide-react";
import { useState } from "react";

export default function DashboardMockup() {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientY - rect.top - rect.height / 2;
    const y = e.clientX - rect.left - rect.width / 2;

    setRotate({
      x: -(x / rect.height) * 4,
      y: (y / rect.width) * 4,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-6xl mx-auto relative mt-20 sm:mt-24 px-4"
    >
      {/* Glow */}
      <div className="absolute -inset-2 bg-linear-to-r from-primary/20 to-emerald-400/20 blur-3xl rounded-3xl opacity-50" />

      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setRotate({ x: 0, y: 0 })}
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
        style={{ transformStyle: "preserve-3d" }}
        className="
          relative
          bg-white/80 backdrop-blur-2xl
          border border-black/10
          rounded-2xl sm:rounded-3xl
          shadow-2xl
          overflow-hidden
          min-h-100
          sm:min-h-125
          lg:min-h-150
        "
      >
        {/* Sidebar */}
        <div className="absolute left-0 inset-y-0 w-14 sm:w-16 lg:w-20 border-r border-black/5 flex flex-col items-center py-4 sm:py-6 lg:py-8 gap-4 sm:gap-6 lg:gap-8">
          {[Zap, Users, PieChart, Search].map((Icon, i) => (
            <motion.div
              key={i}
              animate={i === 0 ? { scale: [1, 1.08, 1] } : {}}
              transition={{ duration: 2.5, repeat: Infinity }}
              className={`w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 rounded-xl flex items-center justify-center ${
                i === 0
                  ? "bg-primary/10 text-primary"
                  : "bg-black/5 text-black/40"
              }`}
            >
              <Icon className="w-4 h-4 lg:w-5 lg:h-5" />
            </motion.div>
          ))}
        </div>

        {/* Top Bar */}
        <div className="absolute top-0 right-0 left-14 sm:left-16 lg:left-20 h-10 sm:h-12 lg:h-16 border-b border-black/5 flex items-center justify-between px-4 lg:px-8">
          <div className="h-2 sm:h-3 w-24 sm:w-32 lg:w-48 bg-black/5 rounded-full" />
          <div className="flex gap-2 sm:gap-3 lg:gap-4">
            <div className="h-5 w-5 sm:h-6 sm:w-6 lg:h-8 lg:w-8 rounded-full bg-black/5" />
            <div className="h-5 w-12 sm:h-6 sm:w-16 lg:h-8 lg:w-24 bg-primary/10 rounded-full" />
          </div>
        </div>

        {/* Content */}
        <div className="absolute inset-0 top-10 sm:top-12 lg:top-16 left-14 sm:left-16 lg:left-20 p-4 sm:p-6 lg:p-10">
          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8 mb-6 lg:mb-10">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
                className="h-20 sm:h-24 lg:h-32 rounded-xl bg-gray-50 border border-black/5 p-4 lg:p-6"
              >
                <div className="h-2 sm:h-3 w-16 bg-black/10 rounded-full mb-3" />
                <div className="h-4 sm:h-5 lg:h-8 w-20 lg:w-32 bg-black/20 rounded-full" />
              </motion.div>
            ))}
          </div>

          {/* Rows */}
          <div className="space-y-3 sm:space-y-4">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.6 }}
                className="h-10 sm:h-12 lg:h-16 rounded-xl bg-gray-50/50 border border-black/5 flex items-center px-4 lg:px-6 justify-between"
              >
                <div className="flex items-center gap-3 lg:gap-4">
                  <div className="h-5 w-5 sm:h-6 sm:w-6 lg:h-8 lg:w-8 rounded-full bg-primary/10" />
                  <div className="h-2 sm:h-3 w-24 sm:w-28 lg:w-40 bg-black/10 rounded-full" />
                </div>
                <div className="h-2 sm:h-3 w-12 sm:w-16 lg:w-20 bg-primary/20 rounded-full" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Badge */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-xl border border-primary/20 p-3 sm:p-4 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-[2rem] shadow-xl flex flex-col items-center gap-2 lg:gap-4 z-20">
          {/* Pulsing Core */}
          <div className="relative w-8 h-8 sm:w-10 sm:h-10 lg:w-16 lg:h-16 flex items-center justify-center">
            <motion.span
              className="absolute inset-0 rounded-full border-2 border-primary"
              animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
            <div className="w-full h-full rounded-full bg-primary flex items-center justify-center shadow-glow">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 lg:w-8 lg:h-8 text-primary-foreground" />
            </div>
          </div>

          <div className="text-center">
            <p className="font-semibold text-xs sm:text-sm lg:text-lg">
              AI Screening Candidate...
            </p>
            <p className="text-[10px] sm:text-xs lg:text-sm text-primary font-medium italic">
              Accuracy: 99.8%
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
