import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Database, Filter, Brain, BarChart3, Target, CheckCircle, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const pipelineSteps = [
  {
    id: "dataset",
    title: "Dataset",
    icon: Database,
    color: "bg-primary",
    description: "DEAP dataset with 32 subjects, 40 trials each",
    details: [
      "32-channel EEG at 512 Hz sampling rate",
      "40 music video stimuli (60s each)",
      "Self-reported VAD ratings (1-9 scale)",
      "3-second pre-stimulus baseline"
    ],
    reasoning: "DEAP is a widely-used benchmark for emotion recognition, enabling comparison with prior work and reproducibility."
  },
  {
    id: "preprocessing",
    title: "Preprocessing",
    icon: Filter,
    color: "bg-state-focused",
    description: "Clean raw EEG signals from noise and artifacts",
    details: [
      "50 Hz notch filter (remove power-line noise)",
      "0.5-45 Hz bandpass filter (retain EEG bands)",
      "ICA for eye blink and muscle artifact removal",
      "ASR for transient artifact correction",
      "Common Average Referencing (CAR)"
    ],
    reasoning: "Preprocessing is critical because raw EEG contains significant non-brain signals. Each step targets specific artifact types while preserving neural information.",
    code: `# Bandpass filtering
raw.filter(0.5, 45, fir_design='firwin')

# Notch filter for 50 Hz
raw.notch_filter(50, fir_design='firwin')

# ICA for artifact removal
ica = ICA(n_components=20, random_state=42)
ica.fit(raw)
ica.exclude = [0, 3]  # Eye blink, muscle
ica.apply(raw)`
  },
  {
    id: "features",
    title: "Feature Extraction",
    icon: Brain,
    color: "bg-[#8b5cf6]",
    description: "Extract meaningful features from cleaned signals",
    details: [
      "Segment into 2s epochs with 50% overlap",
      "Compute PSD using Welch's method",
      "Extract band power: Theta, Alpha, Beta, Gamma",
      "Baseline normalization for each trial"
    ],
    reasoning: "PSD features capture frequency-domain information known to correlate with emotional states. Band-specific features reduce dimensionality while preserving discriminative information.",
    code: `# Compute PSD with Welch's method
from scipy.signal import welch

freqs, psd = welch(epoch, fs=512, nperseg=256)

# Extract band powers
theta = np.mean(psd[(freqs >= 4) & (freqs < 8)])
alpha = np.mean(psd[(freqs >= 8) & (freqs < 13)])
beta = np.mean(psd[(freqs >= 13) & (freqs < 30)])
gamma = np.mean(psd[(freqs >= 30) & (freqs < 45)])`
  },
  {
    id: "classification",
    title: "Classification",
    icon: BarChart3,
    color: "bg-state-fatigued",
    description: "Train ML models to predict emotional states",
    details: [
      "Binarize VAD labels using median split",
      "Train SVM with RBF kernel",
      "5-fold cross-validation",
      "Hyperparameter tuning via grid search"
    ],
    reasoning: "SVM with RBF kernel handles non-linear relationships in EEG data well. Cross-validation provides robust performance estimates and prevents overfitting.",
    code: `from sklearn.svm import SVC
from sklearn.model_selection import cross_val_score

# SVM classifier with RBF kernel
clf = SVC(kernel='rbf', C=1.0, gamma='scale')

# 5-fold cross-validation
scores = cross_val_score(clf, X, y, cv=5)
print(f"Accuracy: {scores.mean():.2f} ± {scores.std():.2f}")`
  },
  {
    id: "evaluation",
    title: "Evaluation",
    icon: Target,
    color: "bg-state-relaxed",
    description: "Assess model performance comprehensively",
    details: [
      "Accuracy, Precision, Recall, F1-score",
      "Confusion matrix analysis",
      "Leave-One-Subject-Out validation",
      "Statistical significance testing"
    ],
    reasoning: "Multiple metrics provide a complete picture of model performance. LOSO validation tests generalization to new subjects, critical for real-world deployment.",
    code: `from sklearn.metrics import classification_report

y_pred = clf.predict(X_test)
print(classification_report(y_test, y_pred))

# Confusion matrix
cm = confusion_matrix(y_test, y_pred)
sns.heatmap(cm, annot=True, fmt='d')`
  }
];

const PipelineOverview = () => {
  const [selectedStep, setSelectedStep] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Visual Pipeline Diagram */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">End-to-End Pipeline</CardTitle>
          <CardDescription>Click each step to view details, code, and reasoning</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 py-6">
            {pipelineSteps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <button
                  onClick={() => setSelectedStep(selectedStep === step.id ? null : step.id)}
                  className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all hover:scale-105 ${
                    selectedStep === step.id 
                      ? 'border-primary bg-primary/10' 
                      : 'border-border bg-secondary/30 hover:border-muted-foreground'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full ${step.color} flex items-center justify-center mb-2`}>
                    <step.icon className="w-6 h-6 text-background" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{step.title}</span>
                </button>
                {index < pipelineSteps.length - 1 && (
                  <ArrowRight className="w-6 h-6 text-muted-foreground mx-2 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Accordion */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Pipeline Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible value={selectedStep || undefined} onValueChange={(v) => setSelectedStep(v)}>
            {pipelineSteps.map((step) => (
              <AccordionItem key={step.id} value={step.id} className="border-border">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full ${step.color} flex items-center justify-center`}>
                      <step.icon className="w-4 h-4 text-background" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-foreground">{step.title}</p>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pl-11">
                  <div className="space-y-4">
                    {/* Details */}
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-2">Steps:</h4>
                      <ul className="space-y-1">
                        {step.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="w-4 h-4 text-state-relaxed flex-shrink-0" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Reasoning */}
                    <div className="p-3 bg-secondary/50 rounded-lg">
                      <h4 className="text-sm font-medium text-foreground mb-1">Why this approach?</h4>
                      <p className="text-sm text-muted-foreground">{step.reasoning}</p>
                    </div>

                    {/* Code snippet */}
                    {step.code && (
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-2">Code:</h4>
                        <pre className="p-4 bg-background rounded-lg overflow-x-auto text-xs">
                          <code className="text-muted-foreground">{step.code}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      {/* Summary Card */}
      <Card className="bg-card-gradient border-border">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <CheckCircle className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Pipeline Summary</h3>
              <p className="text-muted-foreground">
                This pipeline transforms raw 32-channel EEG recordings into binary emotion predictions. 
                Starting with the DEAP dataset, signals undergo rigorous preprocessing to remove artifacts, 
                followed by PSD-based feature extraction focusing on physiologically meaningful frequency bands. 
                An SVM classifier with 5-fold cross-validation achieves ~72% accuracy in valence classification, 
                demonstrating the feasibility of EEG-based affect recognition.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PipelineOverview;
