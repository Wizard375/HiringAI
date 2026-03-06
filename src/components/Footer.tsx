"use client";

import Link from "next/link";
import { Briefcase, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-black/5 py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 mb-10 sm:mb-12 px-10">
          {/* Logo & Description */}
          <div className="space-y-5 text-center md:text-left ">
            <Link
              href="/"
              className="flex items-center justify-center md:justify-start gap-3 group"
            >
              <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-DEFAULT bg-primary text-primary-foreground shadow-[0_10px_30px_rgba(34,197,94,0.3)] transition-all duration-300 group-hover:scale-110">
                <Briefcase className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>

              <span className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-foreground">
                Hiring Bazaar <span className="text-primary italic">AI</span>
              </span>
            </Link>

            <p className="text-sm sm:text-xl text-muted-foreground leading-relaxed max-w-md mx-auto md:mx-0 font-medium">
              Revolutionizing recruitment through AI-driven automation.
            </p>
          </div>

          {/* Contact Details */}
          <div className="space-y-5 md:text-left">
            <h4 className="font-black tracking-widest uppercase text-foreground">
              Contact Us
            </h4>

            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-center  md:justify-start gap-3 text-muted-foreground font-medium text-sm sm:text-base">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="tel:+919319479654"
                  className="hover:text-primary transition-colors"
                >
                  +91 93194 79654
                </a>
              </li>

              <li className="flex items-center md:justify-start gap-3 text-muted-foreground font-medium text-sm sm:text-base">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="mailto:support@hiringbazaar.com"
                  className="hover:text-primary transition-colors"
                >
                  support@hiringbazaar.com
                </a>
              </li>

              <li className="flex items-start  md:justify-start gap-3 text-muted-foreground font-medium text-sm sm:text-base">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span>Noida Sector 62, Uttar Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-6 sm:pt-8 border-t border-black/5 text-center">
          <p className="text-xs sm:text-sm text-muted-foreground font-medium">
            © {currentYear} Hiring Bazaar AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
