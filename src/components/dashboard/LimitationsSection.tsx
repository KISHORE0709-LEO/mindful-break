import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Lightbulb, Brain, Cpu, Users, Waves, Binary, Clock } from "lucide-react";

const limitations = [
  {
    icon: Users,
    title: "Inter-subject Variability",
    description: "Large individual differences in EEG patterns make subject-independent classification challenging.",
    impact: "Models trained on one group may not generalize well to new subjects.",
    mitigation: "Transfer learning, domain adaptation, or subject-specific calibration sessions."
  },
  {
    icon: Waves,
    title: "Limited EEG Channels",
    description: "32 channels provide moderate spatial resolution but miss fine-grained neural activity patterns.",
    impact: "Subtle emotional signatures localized to small brain regions may be lost.",
    mitigation: "High-density EEG (64-256 channels) or source localization techniques."
  },
  {
    icon: AlertTriangle,
    title: "Noise Sensitivity",
    description: "EEG is highly susceptible to motion, muscle, and environmental artifacts.",
    impact: "Noisy trials may be rejected, reducing data or introducing bias.",
    mitigation: "Robust preprocessing, artifact subspace reconstruction, deep learning for noise rejection."
  },
  {
    icon: Binary,
    title: "Binary Classification Limitation",
    description: "Simplifying emotions to High/Low categories loses granularity of emotional experience.",
    impact: "Cannot distinguish between 'slightly happy' and 'extremely happy'.",
    mitigation: "Regression models for continuous VAD prediction, multi-class classification."
  },
  {
    icon: Clock,
    title: "Temporal Resolution Trade-offs",
    description: "2-second epochs balance frequency resolution and temporal dynamics but may miss rapid emotional shifts.",
    impact: "Short-lived emotional reactions within trials may be averaged out.",
    mitigation: "Shorter epochs, time-frequency analysis, event-related approaches."
  },
  {
    icon: Cpu,
    title: "Computational Constraints",
    description: "Real-time processing requires efficient algorithms and hardware.",
    impact: "Complex models may not be deployable on edge devices or in real-time applications.",
    mitigation: "Model compression, edge-optimized architectures, efficient feature sets."
  },
];

const futureDirections = [
  {
    icon: Brain,
    title: "Deep Learning Approaches",
    description: "CNNs, LSTMs, and Transformers for automatic feature learning from raw EEG.",
    benefit: "End-to-end learning may discover features beyond hand-crafted band powers."
  },
  {
    icon: Users,
    title: "Subject-Independent Training",
    description: "Domain adaptation and transfer learning for cross-subject generalization.",
    benefit: "Models that work out-of-the-box without individual calibration."
  },
  {
    icon: Clock,
    title: "Real-Time Emotion Recognition",
    description: "Streaming analysis with minimal latency for live applications.",
    benefit: "Enable emotion-aware interfaces, adaptive content, and therapeutic tools."
  },
  {
    icon: Lightbulb,
    title: "Multimodal Fusion",
    description: "Combine EEG with ECG, GSR, facial expressions, and speech.",
    benefit: "Complementary signals improve robustness and accuracy."
  },
  {
    icon: Waves,
    title: "Mental Health Applications",
    description: "Depression, anxiety, and stress monitoring through EEG biomarkers.",
    benefit: "Objective measures for diagnosis and treatment response tracking."
  },
  {
    icon: Cpu,
    title: "Human-Computer Interaction",
    description: "Emotion-aware systems that adapt to user state in real-time.",
    benefit: "Personalized learning, gaming, productivity, and accessibility applications."
  },
];

const LimitationsSection = () => {
  return (
    <div className="space-y-6">
      {/* Limitations */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-state-fatigued" />
            <CardTitle className="text-foreground">Current Limitations</CardTitle>
          </div>
          <CardDescription>Challenges and constraints of the current approach</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {limitations.map((item, index) => (
              <Card key={index} className="bg-secondary/30 border-border">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-destructive/10 rounded-lg">
                      <item.icon className="w-5 h-5 text-destructive" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-medium text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                      <div className="pt-2 border-t border-border">
                        <p className="text-xs text-destructive mb-1">
                          <strong>Impact:</strong> {item.impact}
                        </p>
                        <p className="text-xs text-state-relaxed">
                          <strong>Mitigation:</strong> {item.mitigation}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Future Scope */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-state-fatigued" />
            <CardTitle className="text-foreground">Future Scope</CardTitle>
          </div>
          <CardDescription>Promising directions for advancing EEG-based emotion recognition</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {futureDirections.map((item, index) => (
              <Card key={index} className="bg-state-fatigued/5 border-state-fatigued/20 hover:bg-state-fatigued/10 transition-colors">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-state-fatigued/10 rounded-lg">
                      <item.icon className="w-5 h-5 text-state-fatigued" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                      <p className="text-xs text-state-relaxed">
                        <strong>Benefit:</strong> {item.benefit}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Call to Action */}
      <Card className="bg-card-gradient border-primary/30">
        <CardContent className="pt-6">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-foreground mb-2">
              The Future of Emotion AI
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Despite current limitations, EEG-based emotion recognition holds immense potential for 
              healthcare, education, entertainment, and human-computer interaction. Continued research 
              in deep learning, multimodal fusion, and real-time systems will unlock new possibilities 
              for understanding and responding to human emotional states.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LimitationsSection;
