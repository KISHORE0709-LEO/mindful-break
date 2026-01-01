import { Activity, BarChart3, Clock, Home, Settings } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const AppPreviewSection = () => {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-secondary/20">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-glow" />

      <div className="container relative z-10 px-4 md:px-6">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6">
              Your <span className="text-gradient">Mental Wellness</span> Companion
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A beautifully simple interface that shows you what matters—your cognitive 
              state—without the complexity of raw EEG data.
            </p>
          </div>
        </ScrollReveal>

        {/* App mockup */}
        <ScrollReveal delay={0.2}>
          <div className="max-w-sm mx-auto">
            <div className="relative">
              {/* Phone frame */}
              <div className="relative rounded-[3rem] p-3 bg-gradient-to-b from-muted/50 to-muted/30 border border-border/50 shadow-glow">
                <div className="rounded-[2.5rem] overflow-hidden bg-background">
                  {/* Status bar */}
                  <div className="px-6 py-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>9:41</span>
                    <div className="flex items-center gap-1">
                      <Activity className="w-3 h-3" />
                      <span>100%</span>
                    </div>
                  </div>

                  {/* App content */}
                  <div className="px-6 pb-6 space-y-6">
                    {/* Header */}
                    <div className="text-center pt-4">
                      <p className="text-sm text-muted-foreground mb-1">Current State</p>
                      <h3 className="font-heading font-bold text-2xl text-state-focused">Focused</h3>
                    </div>

                    {/* State indicator */}
                    <div className="relative h-48 flex items-center justify-center">
                      {/* Pulsing rings */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-32 h-32 rounded-full bg-state-focused/10 animate-pulse-slow" />
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-24 h-24 rounded-full bg-state-focused/20 animate-pulse-slow" style={{ animationDelay: "0.5s" }} />
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-state-focused flex items-center justify-center shadow-glow">
                          <Activity className="w-8 h-8 text-primary-foreground" />
                        </div>
                      </div>
                    </div>

                    {/* Session info */}
                    <div className="p-4 rounded-2xl bg-secondary/50 border border-border/50">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-muted-foreground">Session Duration</span>
                        <span className="font-semibold">1h 23m</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-state-focused to-primary" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">You're doing great! Consider a break in 15 mins.</p>
                    </div>

                    {/* Quick stats */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3 rounded-xl bg-secondary/30 text-center">
                        <div className="text-lg font-bold text-state-focused">78%</div>
                        <div className="text-xs text-muted-foreground">Focus</div>
                      </div>
                      <div className="p-3 rounded-xl bg-secondary/30 text-center">
                        <div className="text-lg font-bold text-state-relaxed">4</div>
                        <div className="text-xs text-muted-foreground">Breaks</div>
                      </div>
                      <div className="p-3 rounded-xl bg-secondary/30 text-center">
                        <div className="text-lg font-bold text-accent">92</div>
                        <div className="text-xs text-muted-foreground">Score</div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom nav */}
                  <div className="px-6 py-4 border-t border-border/50 flex items-center justify-around">
                    <Home className="w-6 h-6 text-primary" />
                    <Clock className="w-6 h-6 text-muted-foreground" />
                    <BarChart3 className="w-6 h-6 text-muted-foreground" />
                    <Settings className="w-6 h-6 text-muted-foreground" />
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-state-focused/20 rounded-full blur-2xl" />
            </div>
          </div>
        </ScrollReveal>

        {/* App screens list */}
        <ScrollReveal delay={0.4}>
          <div className="mt-16 max-w-3xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
              {[
                { icon: Home, label: "Home", active: true },
                { icon: Clock, label: "Sessions" },
                { icon: BarChart3, label: "Insights" },
                { icon: Activity, label: "History" },
                { icon: Settings, label: "Settings" },
              ].map((screen) => (
                <div
                  key={screen.label}
                  className={`p-4 rounded-xl border transition-all ${
                    screen.active
                      ? "bg-primary/10 border-primary/30 text-foreground"
                      : "bg-secondary/30 border-border/50 text-muted-foreground"
                  }`}
                >
                  <screen.icon className="w-5 h-5 mx-auto mb-2" />
                  <span className="text-sm font-medium">{screen.label}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default AppPreviewSection;
