import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Activity, Zap, Moon, Play, Pause, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "./ScrollReveal";

type MentalState = "focused" | "relaxed" | "fatigued";

interface FrequencyBand {
  name: string;
  range: string;
  value: number;
  color: string;
}

const InteractiveDemo = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentState, setCurrentState] = useState<MentalState>("focused");
  const [confidence, setConfidence] = useState(85);
  const [sessionTime, setSessionTime] = useState(0);
  const [frequencies, setFrequencies] = useState<FrequencyBand[]>([
    { name: "Theta", range: "4-8 Hz", value: 25, color: "bg-state-fatigued" },
    { name: "Alpha", range: "8-13 Hz", value: 30, color: "bg-state-relaxed" },
    { name: "Beta", range: "13-30 Hz", value: 65, color: "bg-state-focused" },
  ]);
  const [waveData, setWaveData] = useState<number[]>(Array(50).fill(50));
  const [showRecommendation, setShowRecommendation] = useState(false);

  // Simulate EEG wave data
  const generateWavePoint = useCallback((baseValue: number) => {
    const noise = (Math.random() - 0.5) * 30;
    const wave = Math.sin(Date.now() / 200) * 15;
    return Math.max(10, Math.min(90, baseValue + noise + wave));
  }, []);

  // Update wave visualization
  useEffect(() => {
    if (!isRunning) return;
    
    const interval = setInterval(() => {
      setWaveData(prev => {
        const newData = [...prev.slice(1)];
        const baseValue = currentState === "focused" ? 60 : currentState === "relaxed" ? 40 : 30;
        newData.push(generateWavePoint(baseValue));
        return newData;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isRunning, currentState, generateWavePoint]);

  // Simulate state changes over time
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSessionTime(prev => prev + 1);
    }, 1000);

    const stateTimer = setInterval(() => {
      // Simulate mental state progression
      const rand = Math.random();
      const timeBasedFatigue = sessionTime / 120; // Increase fatigue likelihood over time
      
      if (rand < 0.3 + timeBasedFatigue) {
        setCurrentState("fatigued");
        setFrequencies([
          { name: "Theta", range: "4-8 Hz", value: 55 + Math.random() * 15, color: "bg-state-fatigued" },
          { name: "Alpha", range: "8-13 Hz", value: 25 + Math.random() * 10, color: "bg-state-relaxed" },
          { name: "Beta", range: "13-30 Hz", value: 20 + Math.random() * 15, color: "bg-state-focused" },
        ]);
        setConfidence(75 + Math.random() * 15);
        
        // Show break recommendation after sustained fatigue
        if (sessionTime > 30 && Math.random() > 0.5) {
          setShowRecommendation(true);
        }
      } else if (rand < 0.6) {
        setCurrentState("relaxed");
        setFrequencies([
          { name: "Theta", range: "4-8 Hz", value: 30 + Math.random() * 10, color: "bg-state-fatigued" },
          { name: "Alpha", range: "8-13 Hz", value: 55 + Math.random() * 15, color: "bg-state-relaxed" },
          { name: "Beta", range: "13-30 Hz", value: 35 + Math.random() * 10, color: "bg-state-focused" },
        ]);
        setConfidence(80 + Math.random() * 15);
        setShowRecommendation(false);
      } else {
        setCurrentState("focused");
        setFrequencies([
          { name: "Theta", range: "4-8 Hz", value: 20 + Math.random() * 10, color: "bg-state-fatigued" },
          { name: "Alpha", range: "8-13 Hz", value: 30 + Math.random() * 10, color: "bg-state-relaxed" },
          { name: "Beta", range: "13-30 Hz", value: 60 + Math.random() * 20, color: "bg-state-focused" },
        ]);
        setConfidence(85 + Math.random() * 10);
        setShowRecommendation(false);
      }
    }, 3000);

    return () => {
      clearInterval(timer);
      clearInterval(stateTimer);
    };
  }, [isRunning, sessionTime]);

  const handleReset = () => {
    setIsRunning(false);
    setSessionTime(0);
    setCurrentState("focused");
    setConfidence(85);
    setShowRecommendation(false);
    setWaveData(Array(50).fill(50));
    setFrequencies([
      { name: "Theta", range: "4-8 Hz", value: 25, color: "bg-state-fatigued" },
      { name: "Alpha", range: "8-13 Hz", value: 30, color: "bg-state-relaxed" },
      { name: "Beta", range: "13-30 Hz", value: 65, color: "bg-state-focused" },
    ]);
  };

  const stateConfig = {
    focused: {
      label: "Focused",
      color: "text-state-focused",
      bgColor: "bg-state-focused/20",
      borderColor: "border-state-focused/30",
      icon: Zap,
    },
    relaxed: {
      label: "Relaxed",
      color: "text-state-relaxed",
      bgColor: "bg-state-relaxed/20",
      borderColor: "border-state-relaxed/30",
      icon: Moon,
    },
    fatigued: {
      label: "Fatigued",
      color: "text-state-fatigued",
      bgColor: "bg-state-fatigued/20",
      borderColor: "border-state-fatigued/30",
      icon: Activity,
    },
  };

  const config = stateConfig[currentState];
  const StateIcon = config.icon;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container relative z-10 px-4 md:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-secondary border border-border/50 text-sm font-medium text-muted-foreground mb-6">
              Interactive Demo
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6">
              See It In <span className="text-gradient">Action</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience how MindFlow analyzes brain signals in real-time to detect your mental state
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="max-w-5xl mx-auto">
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-xl">
              {/* Demo Header */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Brain className="w-6 h-6 text-primary" />
                    <span className="font-semibold text-foreground">MindFlow Demo</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Session: {formatTime(sessionTime)}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={isRunning ? "outline" : "hero"}
                    size="sm"
                    onClick={() => setIsRunning(!isRunning)}
                  >
                    {isRunning ? (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Start Session
                      </>
                    )}
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleReset}>
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Left: Wave Visualization */}
                <div className="space-y-6">
                  {/* EEG Wave */}
                  <div className="bg-secondary/50 rounded-xl p-4 border border-border/50">
                    <div className="text-sm text-muted-foreground mb-3">EEG Signal</div>
                    <div className="h-32 relative overflow-hidden">
                      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <motion.path
                          d={`M 0 ${100 - waveData[0]} ${waveData.map((v, i) => `L ${(i / (waveData.length - 1)) * 100} ${100 - v}`).join(" ")}`}
                          fill="none"
                          stroke="hsl(var(--primary))"
                          strokeWidth="0.5"
                          className="drop-shadow-[0_0_8px_hsl(var(--primary))]"
                        />
                      </svg>
                      {!isRunning && (
                        <div className="absolute inset-0 flex items-center justify-center bg-secondary/80 backdrop-blur-sm">
                          <span className="text-muted-foreground text-sm">Click "Start Session" to begin</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Frequency Bands */}
                  <div className="bg-secondary/50 rounded-xl p-4 border border-border/50">
                    <div className="text-sm text-muted-foreground mb-4">Frequency Analysis</div>
                    <div className="space-y-4">
                      {frequencies.map((band, index) => (
                        <div key={band.name}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-foreground">{band.name}</span>
                            <span className="text-muted-foreground">{band.range}</span>
                          </div>
                          <div className="h-3 bg-secondary rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full ${band.color} rounded-full`}
                              initial={{ width: "25%" }}
                              animate={{ width: `${band.value}%` }}
                              transition={{ duration: 0.5, ease: "easeOut" }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: State Display */}
                <div className="space-y-6">
                  {/* Current State */}
                  <motion.div
                    key={currentState}
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`${config.bgColor} ${config.borderColor} border rounded-xl p-6 text-center`}
                  >
                    <div className="mb-4">
                      <motion.div
                        animate={{ 
                          scale: isRunning ? [1, 1.1, 1] : 1,
                          opacity: isRunning ? [0.7, 1, 0.7] : 0.5
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className={`w-20 h-20 mx-auto rounded-full ${config.bgColor} flex items-center justify-center border ${config.borderColor}`}
                      >
                        <StateIcon className={`w-10 h-10 ${config.color}`} />
                      </motion.div>
                    </div>
                    <div className={`text-2xl font-bold ${config.color} mb-2`}>
                      {config.label}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Confidence: {confidence.toFixed(0)}%
                    </div>
                  </motion.div>

                  {/* Break Recommendation */}
                  <AnimatePresence>
                    {showRecommendation && (
                      <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="bg-state-fatigued/10 border border-state-fatigued/30 rounded-xl p-4"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-state-fatigued/20 flex items-center justify-center flex-shrink-0">
                            <Activity className="w-5 h-5 text-state-fatigued" />
                          </div>
                          <div>
                            <div className="font-semibold text-foreground mb-1">
                              Break Recommended
                            </div>
                            <div className="text-sm text-muted-foreground mb-3">
                              Sustained mental fatigue detected. A short break can help restore focus.
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="text-xs">
                                5 min break
                              </Button>
                              <Button size="sm" variant="ghost" className="text-xs text-muted-foreground">
                                Dismiss
                              </Button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Session Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-secondary/50 rounded-xl p-4 border border-border/50 text-center">
                      <div className="text-2xl font-bold text-foreground">
                        {isRunning ? Math.floor(sessionTime * 0.8) : 0}
                      </div>
                      <div className="text-xs text-muted-foreground">Windows Analyzed</div>
                    </div>
                    <div className="bg-secondary/50 rounded-xl p-4 border border-border/50 text-center">
                      <div className="text-2xl font-bold text-foreground">
                        {isRunning ? Math.floor(confidence) : 0}%
                      </div>
                      <div className="text-xs text-muted-foreground">Avg Confidence</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default InteractiveDemo;
