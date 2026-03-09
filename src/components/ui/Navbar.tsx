"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Briefcase, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-black/5 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo (hidden on mobile) */}
        <Link href="/" className="hidden sm:flex items-center gap-3 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-DEFAULT bg-primary text-white shadow-md group-hover:scale-105 transition">
            <Briefcase size={20} />
          </div>

          <span className="text-xl font-bold tracking-tight text-black">
            Hiring Bazaar <span className="text-primary italic">AI</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10 text-[15px] font-medium">
          <Link
            href="/features"
            className="relative text-gray-600 hover:text-black transition group"
          >
            Features
            <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link
            href="/about"
            className="relative text-gray-600 hover:text-black transition group"
          >
            How it Works
            <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link
            href="/pricing"
            className="relative text-gray-600 hover:text-black transition group"
          >
            Pricing
            <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link
            href="/contact"
            className="relative text-gray-600 hover:text-black transition group"
          >
            Contact
            <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/signin"
            data-cursor="invert"
            className="px-5 py-2.5 rounded-xl border border-primary text-primary font-semibold hover:bg-green-600 hover:text-white transition"
          >
            Login
          </Link>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/signup"
            data-cursor="invert"
            className="px-5 py-2.5 rounded-xl bg-primary text-white font-semibold shadow-md hover:bg-green-600 transition"
          >
            Get Started
          </motion.a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-gray-700 ml-auto"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile / Tablet Menu */}

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden bg-white border-t border-black/5 shadow-lg"
          >
            <div className="flex flex-col px-6 py-6 space-y-5 text-gray-700 font-medium">
              <Link href="#features">Features</Link>
              <Link href="#how">How it Works</Link>
              <Link href="#pricing">Pricing</Link>
              <Link href="#contact">Contact</Link>

              <Link
                href="/signin"
                className="mt-4 px-4 py-2 rounded-lg border border-primary text-primary text-center"
              >
                Login
              </Link>

              <Link
                href="/signup"
                className="px-4 py-2 rounded-lg bg-primary text-white text-center"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
