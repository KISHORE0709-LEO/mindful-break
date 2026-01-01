import { 
  Activity, 
  Bell, 
  Brain, 
  Eye, 
  LineChart, 
  Lock, 
  RefreshCw, 
  Shield, 
  Smartphone, 
  Sparkles,
  Timer,
  Zap
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const features = [
  {
    icon: Brain,
    title: "Mental State Monitoring",
    description: "Continuous EEG-based inference of cognitive conditions",
    category: "Core",
  },
  {
    icon: Sparkles,
    title: "Confidence-Aware",
    description: "Trend analysis with sliding windows prevents false alerts",
    category: "Core",
  },
  {
    icon: Bell,
    title: "Smart Break Recommendations",
    description: "Micro-breaks, stretch reminders, hydration prompts",
    category: "Core",
  },
  {
    icon: Eye,
    title: "Non-Intrusive UX",
    description: "Gentle nudges, not forced interruptions",
    category: "Experience",
  },
  {
    icon: Timer,
    title: "Session Tracking",
    description: "Start/stop work sessions with real-time feedback",
    category: "Experience",
  },
  {
    icon: LineChart,
    title: "Insights & Trends",
    description: "Daily and weekly cognitive patterns visualization",
    category: "Experience",
  },
  {
    icon: RefreshCw,
    title: "Modular Architecture",
    description: "Each component can evolve independently",
    category: "Technical",
  },
  {
    icon: Zap,
    title: "Real-Time Capable",
    description: "Low-latency processing for immediate feedback",
    category: "Technical",
  },
  {
    icon: Smartphone,
    title: "Hardware Agnostic",
    description: "Works with EEG headbands or proxy signals",
    category: "Technical",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="container relative z-10 px-4 md:px-6">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6">
              Everything You Need for
              <span className="text-gradient"> Mental Wellness</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A comprehensive suite of features designed to support your cognitive 
              health throughout the day.
            </p>
          </div>
        </ScrollReveal>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 0.05}>
              <div
                className="group relative p-6 rounded-2xl bg-card-gradient border border-border/50 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 h-full"
              >
                {/* Category badge */}
                <div className="absolute top-4 right-4">
                  <span className="text-xs text-muted-foreground/60 font-medium">
                    {feature.category}
                  </span>
                </div>

                {/* Icon */}
                <div className="mb-4 p-3 rounded-xl bg-primary/10 w-fit group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>

                {/* Content */}
                <h3 className="font-heading font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
