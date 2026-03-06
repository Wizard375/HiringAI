import Container from "@/components/ui/Container";
import HeroMotion from "./HeroMotion";
import HeroParticles from "@/components/ui/HeroParticles";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-5">
      <HeroParticles />
      <Container>
        <HeroMotion />
      </Container>
    </section>
  );
}
