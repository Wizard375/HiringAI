"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type Company =
  | { name: string; logo: string; isText?: false }
  | { name: string; isText: true; logo?: never };

const TrustedBySection = () => {
  const companies: Company[] = [
    { name: "Changepay", logo: "/logos/Changepay.png" },
    { name: "Dcodecafe</>", isText: true },
    { name: "Kalakriti", logo: "/logos/Kalakriti.png" },
    { name: "Kritcare", logo: "/logos/Kritcare.png" },
    { name: "Olinp", logo: "/logos/Olinp.png" },
  ];

  // Duplicate for seamless loop
  const marqueeItems = [...companies, ...companies];

  return (
    <section className="py-24 bg-white border-y border-black/5 overflow-hidden">
      <div className="container mx-auto px-4">
        <p className="text-center text-muted-foreground mb-16 font-bold tracking-[0.2em] uppercase text-xs">
          Powering the world's most innovative teams
        </p>

        <div className="relative overflow-hidden">
          {/* Gradient fade edges */}
          <div className="absolute left-0 top-0 h-full w-20 bg-linear-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 h-full w-20 bg-linear-to-l from-white to-transparent z-10" />

          <motion.div
            className="flex gap-10 md:gap-15 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear",
            }}
          >
            {marqueeItems.map((company, index) => (
              <div
                key={`${company.name}-${index}`}
                className="flex items-center justify-center min-w-30 md:min-w-40"
              >
                {company.isText ? (
                  <span className="text-xl md:text-2xl font-black tracking-tighter text-black  transition">
                    Dcodecafe
                    <span className="text-primary">&lt;/&gt;</span>
                  </span>
                ) : (
                  <Image
                    src={company.logo}
                    alt={company.name}
                    width={140}
                    height={60}
                    className="h-15 md:h-20 w-auto object-contain transition"
                  />
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBySection;
