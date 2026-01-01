import { Sparkles } from "lucide-react";
import BrainWaveAnimation from "./BrainWaveAnimation";
import WaitlistForm from "./WaitlistForm";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToDemo = () => {
    document.getElementById("demo-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient pt-20">
      {/* Ambient glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-state-focused/15 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: "2s" }} />

      {/* Wave animation background */}
      <div className="absolute inset-0 top-1/3">
        <BrainWaveAnimation />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 md:px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border/50 animate-fade-up">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              EEG-Powered Mental Wellness
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl leading-tight animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Know When Your Brain
            <span className="block text-gradient">Needs Rest</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Real-time cognitive monitoring that detects mental fatigue before burnout. 
            Get gentle break recommendations based on your actual brain state, not generic timers.
          </p>

          {/* Waitlist Form */}
          <div className="flex flex-col items-center justify-center gap-4 pt-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <WaitlistForm variant="hero" />
            <Button variant="heroOutline" size="lg" onClick={scrollToDemo}>
              Watch Demo
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="pt-12 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <p className="text-sm text-muted-foreground mb-4">Designed with your privacy in mind</p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-muted-foreground/60">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-state-relaxed" />
                No raw data storage
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-state-focused" />
                Non-diagnostic
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                User-controlled
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
