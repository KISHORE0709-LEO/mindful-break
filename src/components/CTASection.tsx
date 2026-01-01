import { Sparkles } from "lucide-react";
import WaitlistForm from "./WaitlistForm";
import ScrollReveal from "./ScrollReveal";

const CTASection = () => {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[150px]" />

      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border/50 mb-8">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                Join the Early Access Program
              </span>
            </div>

            {/* Headline */}
            <h2 className="font-heading font-bold text-3xl md:text-5xl lg:text-6xl mb-6">
              Ready to Know Your
              <span className="block text-gradient">Mental State?</span>
            </h2>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Be among the first to experience brain-signal-driven wellness. 
              Get early access and help shape the future of cognitive monitoring.
            </p>

            {/* Waitlist Form */}
            <div className="flex justify-center mb-8">
              <WaitlistForm variant="cta" />
            </div>

            {/* Trust note */}
            <p className="text-sm text-muted-foreground">
              No credit card required • Privacy-first • Non-diagnostic
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
