"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, duration = 1500) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const startTime = performance.now();

    const update = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const value = Math.floor(progress * target);
      setCount(value);

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  }, [target, duration]);

  return count;
}

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const count60 = useCountUp(isInView ? 60 : 0);
  const count30 = useCountUp(isInView ? 30 : 0);
  const count15 = useCountUp(isInView ? 15 : 0);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="mt-5 lg:mt-15 w-full max-w-3xl mx-auto grid grid-cols-3 divide-x divide-border"
    >
      <div className="px-6 text-center">
        <div className="text-4xl md:text-5xl font-extrabold text-foreground">
          {count60}%
        </div>
        <div className="text-xs text-muted-foreground font-black tracking-widest uppercase">
          Faster Hires
        </div>
      </div>

      <div className="px-6 text-center">
        <div className="text-4xl md:text-5xl font-extrabold text-foreground">
          {count30}%
        </div>
        <div className="text-xs text-muted-foreground font-black tracking-widest uppercase">
          Cost Savings
        </div>
      </div>

      <div className="px-6 text-center">
        <div className="text-4xl md:text-5xl font-extrabold text-foreground">
          {count15}+
        </div>
        <div className="text-xs text-muted-foreground font-black tracking-widest uppercase">
          HR Partners
        </div>
      </div>
    </motion.div>
  );
}
