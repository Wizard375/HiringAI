import type { ReactNode } from "react";
import CustomCursor from "@/components/ui/CustomCursor";
import HeroParticles from "@/components/ui/HeroParticles";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <CustomCursor />
      <HeroParticles id="auth-particles" className="pointer-events-none absolute inset-0 z-0" />

      <div className="relative z-10 min-h-screen">{children}</div>
    </div>
  );
}
