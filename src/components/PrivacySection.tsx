import { Check, Heart, Lock, Shield, UserCheck } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const guarantees = [
  {
    icon: Shield,
    title: "No Emotion Labeling",
    description: "We detect cognitive states, not emotions or thoughts",
  },
  {
    icon: Lock,
    title: "No Raw EEG Storage",
    description: "Only processed insights are retained, never raw brain signals",
  },
  {
    icon: UserCheck,
    title: "User-Controlled Data",
    description: "You decide what's stored and can delete anytime",
  },
  {
    icon: Heart,
    title: "Non-Diagnostic",
    description: "A wellness companion, not a medical device",
  },
];

const PrivacySection = () => {
  return (
    <section id="privacy" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />

      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <ScrollReveal direction="left">
              <div>
                <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6">
                  Your Mind,
                  <span className="text-gradient"> Your Privacy</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Brain data is deeply personal. We've designed MindFlow with privacy 
                  at its core, ensuring you get the benefits of cognitive monitoring 
                  without compromising your mental privacy.
                </p>

                {/* Quote box */}
                <div className="p-6 rounded-2xl bg-card-gradient border border-border/50">
                  <blockquote className="text-muted-foreground italic">
                    "This system supports mental awareness; it does not judge, 
                    diagnose, or surveil."
                  </blockquote>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-state-relaxed" />
                    <span className="text-sm font-medium">MindFlow Ethics Commitment</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right - Guarantees */}
            <div className="space-y-4">
              {guarantees.map((item, index) => (
                <ScrollReveal key={item.title} delay={index * 0.1} direction="right">
                  <div
                    className="group flex items-start gap-4 p-5 rounded-2xl bg-card-gradient border border-border/50 hover:border-state-relaxed/30 transition-all"
                  >
                    <div className="p-3 rounded-xl bg-state-relaxed/10 group-hover:bg-state-relaxed/20 transition-colors">
                      <item.icon className="w-6 h-6 text-state-relaxed" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-heading font-semibold">{item.title}</h3>
                        <Check className="w-4 h-4 text-state-relaxed" />
                      </div>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacySection;
