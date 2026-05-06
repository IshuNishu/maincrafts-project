import heroBg from "@/assets/hero-bg.jpg";
import { ArrowRight } from "lucide-react";

const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
    <img
      src={heroBg}
      alt="Abstract gradient background"
      width={1920}
      height={1280}
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-br from-brand-deep/70 via-brand/50 to-brand-glow/40" />

    <div className="relative z-10 container mx-auto px-4 text-center text-brand-foreground">
      <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm font-medium mb-6 animate-fade-in">
        ⚡ Welcome to the future of web
      </span>
      <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fade-in-up">
        Build Smarter with <br />
        <span className="bg-gradient-to-r from-white to-brand-glow bg-clip-text text-transparent">
          MainCrafts 🚀
        </span>
      </h1>
      <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 text-white/90 animate-fade-in-up">
        Beautiful, scalable, and lightning-fast web experiences crafted for startups,
        creators, and dreamers ready to launch.
      </p>
      <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up">
        <a href="#features" className="group inline-flex items-center gap-2 bg-white text-brand px-7 py-3.5 rounded-full font-semibold shadow-glow hover:scale-105 transition-smooth">
          Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-smooth" />
        </a>
        <a href="#contact" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/30 text-white px-7 py-3.5 rounded-full font-semibold hover:bg-white/20 transition-smooth">
          Apply Now
        </a>
      </div>
    </div>

    <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-background to-transparent" />
  </section>
);

export default Hero;
