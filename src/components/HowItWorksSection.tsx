import { Activity, ArrowRight, Brain, Coffee, Cpu, LineChart } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    icon: Activity,
    title: "Signal Input",
    description: "EEG or proxy signals (session duration, interaction patterns)",
    color: "text-state-focused",
  },
  {
    icon: Cpu,
    title: "Signal Processing",
    description: "Band-pass filtering, noise reduction, normalization",
    color: "text-primary",
  },
  {
    icon: LineChart,
    title: "Frequency Analysis",
    description: "Theta, Alpha, Beta band power extraction",
    color: "text-state-relaxed",
  },
  {
    icon: Brain,
    title: "State Estimation",
    description: "Focused, Relaxed, or Fatigued classification",
    color: "text-accent",
  },
  {
    icon: Coffee,
    title: "Break Recommendation",
    description: "Timely, non-intrusive suggestions",
    color: "text-state-fatigued",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 md:py-32 relative overflow-hidden bg-secondary/20">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-state-focused/10 rounded-full blur-[150px] -translate-y-1/2" />

      <div className="container relative z-10 px-4 md:px-6">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6">
              How <span className="text-gradient">MindFlow</span> Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A modular, scientifically-grounded pipeline that converts neural signals 
              into actionable mental state insights.
            </p>
          </div>
        </ScrollReveal>

        {/* Pipeline visualization */}
        <div className="max-w-5xl mx-auto">
          <div className="relative flex flex-col lg:flex-row items-center lg:items-start justify-between gap-4">
            {steps.map((step, index) => (
              <ScrollReveal key={step.title} delay={index * 0.1}>
                <div className="flex flex-col lg:flex-row items-center gap-4 flex-1">
                  {/* Step card */}
                  <div className="relative group">
                    <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative p-6 rounded-2xl bg-card-gradient border border-border/50 group-hover:border-primary/30 transition-all duration-300 min-w-[200px]">
                      <div className={`mb-4 p-3 rounded-xl bg-secondary/50 w-fit mx-auto ${step.color}`}>
                        <step.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-heading font-semibold text-center mb-2">{step.title}</h3>
                      <p className="text-muted-foreground text-sm text-center">{step.description}</p>
                    </div>
                  </div>

                  {/* Arrow (not on last item) */}
                  {index < steps.length - 1 && (
                    <ArrowRight className="w-6 h-6 text-muted-foreground/40 hidden lg:block flex-shrink-0" />
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Frequency bands info */}
        <ScrollReveal delay={0.5}>
          <div className="mt-20 max-w-3xl mx-auto">
            <div className="p-8 rounded-3xl bg-card-gradient border border-border/50">
              <h3 className="font-heading font-semibold text-xl mb-6 text-center">
                Frequency Band Analysis
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 rounded-xl bg-secondary/30">
                  <div className="text-2xl font-bold text-state-fatigued mb-1">Theta</div>
                  <div className="text-sm text-muted-foreground mb-2">4–8 Hz</div>
                  <div className="text-xs text-muted-foreground">Mental Fatigue</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-secondary/30">
                  <div className="text-2xl font-bold text-state-relaxed mb-1">Alpha</div>
                  <div className="text-sm text-muted-foreground mb-2">8–13 Hz</div>
                  <div className="text-xs text-muted-foreground">Relaxation</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-secondary/30">
                  <div className="text-2xl font-bold text-state-focused mb-1">Beta</div>
                  <div className="text-sm text-muted-foreground mb-2">13–30 Hz</div>
                  <div className="text-xs text-muted-foreground">Focus</div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default HowItWorksSection;
