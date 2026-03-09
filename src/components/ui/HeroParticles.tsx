"use client";

import { useEffect, useState } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

type HeroParticlesProps = {
  className?: string;
  id?: string;
};

export default function HeroParticles({
  className = "absolute inset-0 -z-10",
  id = "hero-particles",
}: HeroParticlesProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadSlim(window.tsParticles).then(() => {
      setLoaded(true);
    });
  }, []);

  if (!loaded) return null;

  return (
    <Particles
      id={id}
      options={{
        background: {
          color: "transparent",
        },
        fpsLimit: 60,
        particles: {
          number: {
            value: 400,
            density: {
              enable: true,
            },
          },
          color: {
            value: "#22c55e",
          },
          links: {
            enable: true,
            distance: 150,
            color: "#22c55e",
            opacity: 0.15,
            width: 1,
          },
          move: {
            enable: true,
            speed: 0.5,
            outModes: {
              default: "out",
            },
          },
          opacity: {
            value: 0.3,
          },
          size: {
            value: { min: 1, max: 3 },
          },
        },
        detectRetina: true,
      }}
      className={className}
    />
  );
}
