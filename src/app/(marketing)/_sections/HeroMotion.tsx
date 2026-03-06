"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Briefcase, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function HeroMotion() {
  const [italic, setItalic] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setItalic(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="w-full min-h-screen flex items-start pt-26 px-4 lg:px-6">
      <div className="grid lg:grid-cols-[45%_55%] items-center w-full">
        {/* CONTENT */}
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="flex h-12 w-12 items-center justify-center rounded-DEFAULT bg-primary text-primary-foreground shadow-[0_10px_30px_rgba(34,197,94,0.3)] transition-all duration-300 group-hover:scale-110">
                <Briefcase className="h-6 w-6" />
              </div>

              <span className="text-3xl font-black tracking-tight">
                Hiring Bazaar <span className="text-primary italic">AI</span>
              </span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-bold tracking-widest uppercase mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            The Future of Recruitment
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.05]"
          >
            Hiring Bazaar <br />
            <motion.span
              animate={{
                skewX: italic ? -15 : 0,
                letterSpacing: italic ? "-0.02em" : "0em",
              }}
              transition={{ duration: 0.15 }}
              className="text-gradient-primary inline-block"
            >
              AI Edition.
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-5 text-lg md:text-xl text-muted-foreground"
          >
            An intelligent copilot that automates hiring workflows end-to-end
            with enterprise precision.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              data-cursor="invert"
              href="/signup"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-DEFAULT text-lg font-bold shadow-glow hover:scale-105 transition"
            >
              Start Free Trial
            </Link>

            <Link
              href="/"
              data-cursor="invert"
              className="inline-flex items-center gap-2 px-8 py-4 border border-accent text-black rounded-DEFAULT text-lg font-semibold hover:bg-accent hover:text-white transition"
            >
              Learn More
              <ChevronRight />
            </Link>
          </motion.div>
        </div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center lg:justify-start"
        >
          <Image
            src="/hero/hero1.png"
            alt="AI Hiring Illustration"
            width={1200}
            height={1200}
            priority
            className="w-full lg:w-[120%] xl:w-[140%] mt-5 lg:mt-5"
          />
        </motion.div>
      </div>
    </section>
  );
}
