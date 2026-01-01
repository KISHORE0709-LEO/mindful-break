import { AlertTriangle, Clock, FileQuestion, Gauge, X } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const problems = [
  {
    icon: Clock,
    title: "Timers (Pomodoro)",
    problem: "Generic, ignores mental state",
  },
  {
    icon: FileQuestion,
    title: "Self-report Apps",
    problem: "Subjective & inconsistent",
  },
  {
    icon: Gauge,
    title: "Productivity Apps",
    problem: "Measure output, not cognition",
  },
  {
    icon: AlertTriangle,
    title: "Wellness Surveys",
    problem: "Reactive, not real-time",
  },
];

const ProblemSection = () => {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-state-fatigued/5 rounded-full blur-[150px]" />

      <div className="container relative z-10 px-4 md:px-6">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6">
              The Silent Crisis of
              <span className="text-state-fatigued"> Mental Fatigue</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Students study for hours without realizing mental fatigue. Employees work 
              long shifts ignoring cognitive overload. The biggest issue isn't effort—it's 
              <span className="text-foreground font-medium"> lack of awareness</span>.
            </p>
          </div>
        </ScrollReveal>

        {/* Problem cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {problems.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.1}>
              <div
                className="group relative p-6 rounded-2xl bg-card-gradient border border-border/50 hover:border-state-fatigued/30 transition-all duration-300 h-full"
              >
                {/* X icon overlay */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <X className="w-5 h-5 text-state-fatigued/60" />
                </div>

                <div className="mb-4 p-3 rounded-xl bg-secondary/50 w-fit">
                  <item.icon className="w-6 h-6 text-muted-foreground" />
                </div>

                <h3 className="font-heading font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.problem}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Conclusion */}
        <ScrollReveal delay={0.4}>
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-secondary/50 border border-border/50">
              <div className="w-3 h-3 rounded-full bg-state-fatigued animate-pulse" />
              <span className="text-muted-foreground">
                None of these measure <span className="text-foreground font-medium">actual cognitive condition</span>
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ProblemSection;
