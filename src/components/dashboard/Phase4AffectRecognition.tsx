import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { Info, Play, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

// Classification results
const classificationResults = {
  svm: { accuracy: 72.4, f1: 0.71, precision: 0.73, recall: 0.70 },
  rf: { accuracy: 68.9, f1: 0.67, precision: 0.69, recall: 0.66 },
  knn: { accuracy: 61.2, f1: 0.59, precision: 0.62, recall: 0.58 },
};

// Confusion matrix data (for SVM)
const confusionMatrix = {
  valence: [
    { actual: "High", predictedHigh: 145, predictedLow: 55 },
    { actual: "Low", predictedHigh: 42, predictedLow: 158 },
  ],
  arousal: [
    { actual: "High", predictedHigh: 138, predictedLow: 62 },
    { actual: "Low", predictedHigh: 51, predictedLow: 149 },
  ],
};

// Class distribution
const classDistribution = [
  { name: "High Valence", value: 215, color: "hsl(var(--state-relaxed))" },
  { name: "Low Valence", value: 185, color: "hsl(var(--destructive))" },
];

const arousalDistribution = [
  { name: "High Arousal", value: 198, color: "hsl(var(--state-focused))" },
  { name: "Low Arousal", value: 202, color: "hsl(var(--muted))" },
];

// Cross-validation results
const cvResults = [
  { fold: "Fold 1", accuracy: 71.2 },
  { fold: "Fold 2", accuracy: 74.5 },
  { fold: "Fold 3", accuracy: 69.8 },
  { fold: "Fold 4", accuracy: 73.1 },
  { fold: "Fold 5", accuracy: 72.4 },
];

const Phase4AffectRecognition = () => {
  const [selectedModel, setSelectedModel] = useState<"svm" | "rf" | "knn">("svm");
  const [thresholdMethod, setThresholdMethod] = useState("median");
  const [cvMethod, setCVMethod] = useState("kfold");
  const [isTraining, setIsTraining] = useState(false);

  const handleTrain = () => {
    setIsTraining(true);
    setTimeout(() => setIsTraining(false), 2000);
  };

  const currentResults = classificationResults[selectedModel];

  return (
    <div className="space-y-6">
      <Tabs defaultValue="labeling" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-secondary">
          <TabsTrigger value="labeling">Label Processing</TabsTrigger>
          <TabsTrigger value="classification">Classification</TabsTrigger>
          <TabsTrigger value="distribution">Class Distribution</TabsTrigger>
        </TabsList>

        {/* Label Processing */}
        <TabsContent value="labeling" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">VAD Label Binarization</CardTitle>
              <CardDescription>Convert continuous 1-9 ratings into High/Low classes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <Label className="text-foreground">Thresholding Method:</Label>
                <Select value={thresholdMethod} onValueChange={setThresholdMethod}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="median">Median Split (5.0)</SelectItem>
                    <SelectItem value="fixed">Fixed Threshold (4.5)</SelectItem>
                    <SelectItem value="percentile">Percentile (50th)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <Card className="bg-secondary/30 border-border">
                  <CardContent className="pt-4">
                    <h4 className="font-medium text-foreground mb-2">Valence Threshold</h4>
                    <p className="text-3xl font-bold text-primary">5.0</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      ≥5.0 → High, {"<"}5.0 → Low
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-secondary/30 border-border">
                  <CardContent className="pt-4">
                    <h4 className="font-medium text-foreground mb-2">Arousal Threshold</h4>
                    <p className="text-3xl font-bold text-state-focused">5.0</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      ≥5.0 → High, {"<"}5.0 → Low
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-secondary/30 border-border">
                  <CardContent className="pt-4">
                    <h4 className="font-medium text-foreground mb-2">Dominance Threshold</h4>
                    <p className="text-3xl font-bold text-state-fatigued">5.0</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      ≥5.0 → High, {"<"}5.0 → Low
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-secondary/30 border-border">
                <CardHeader className="flex flex-row items-center gap-2 pb-2">
                  <Info className="w-5 h-5 text-primary" />
                  <CardTitle className="text-foreground text-base">Rationale for Median Split</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground text-sm">
                  <ul className="list-disc list-inside space-y-1">
                    <li>The median split at 5.0 is the natural midpoint of the 1-9 scale</li>
                    <li>Ensures approximately balanced classes for training</li>
                    <li>Consistent with DEAP dataset literature and prior research</li>
                    <li>Alternative: Subject-specific thresholds for personalized models</li>
                  </ul>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Classification */}
        <TabsContent value="classification" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <CardTitle className="text-foreground">Model Training & Evaluation</CardTitle>
                  <CardDescription>Train machine learning classifiers on extracted features</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Select value={selectedModel} onValueChange={(v) => setSelectedModel(v as any)}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="svm">SVM (RBF)</SelectItem>
                      <SelectItem value="rf">Random Forest</SelectItem>
                      <SelectItem value="knn">K-NN</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={cvMethod} onValueChange={setCVMethod}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kfold">5-Fold CV</SelectItem>
                      <SelectItem value="loso">Leave-One-Subject-Out</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button onClick={handleTrain} disabled={isTraining}>
                    {isTraining ? "Training..." : <><Play className="w-4 h-4 mr-2" /> Train</>}
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Metrics */}
              <div className="grid md:grid-cols-4 gap-4">
                <Card className="bg-primary/10 border-primary/30">
                  <CardContent className="pt-4 text-center">
                    <p className="text-sm text-muted-foreground">Accuracy</p>
                    <p className="text-3xl font-bold text-primary">{currentResults.accuracy}%</p>
                  </CardContent>
                </Card>
                <Card className="bg-state-relaxed/10 border-state-relaxed/30">
                  <CardContent className="pt-4 text-center">
                    <p className="text-sm text-muted-foreground">F1 Score</p>
                    <p className="text-3xl font-bold text-state-relaxed">{currentResults.f1}</p>
                  </CardContent>
                </Card>
                <Card className="bg-state-focused/10 border-state-focused/30">
                  <CardContent className="pt-4 text-center">
                    <p className="text-sm text-muted-foreground">Precision</p>
                    <p className="text-3xl font-bold text-state-focused">{currentResults.precision}</p>
                  </CardContent>
                </Card>
                <Card className="bg-state-fatigued/10 border-state-fatigued/30">
                  <CardContent className="pt-4 text-center">
                    <p className="text-sm text-muted-foreground">Recall</p>
                    <p className="text-3xl font-bold text-state-fatigued">{currentResults.recall}</p>
                  </CardContent>
                </Card>
              </div>

              {/* Confusion Matrix */}
              <div>
                <h4 className="text-sm font-medium text-foreground mb-4">Confusion Matrix - Valence Classification</h4>
                <div className="flex justify-center">
                  <div className="inline-block">
                    <div className="grid grid-cols-3 gap-1 text-center">
                      <div className="p-4" />
                      <div className="p-4 font-medium text-muted-foreground">Predicted High</div>
                      <div className="p-4 font-medium text-muted-foreground">Predicted Low</div>
                      
                      <div className="p-4 font-medium text-muted-foreground">Actual High</div>
                      <div className="p-4 bg-state-relaxed/30 rounded-lg">
                        <span className="text-2xl font-bold text-state-relaxed">145</span>
                        <p className="text-xs text-muted-foreground">True Positive</p>
                      </div>
                      <div className="p-4 bg-destructive/20 rounded-lg">
                        <span className="text-2xl font-bold text-destructive">55</span>
                        <p className="text-xs text-muted-foreground">False Negative</p>
                      </div>
                      
                      <div className="p-4 font-medium text-muted-foreground">Actual Low</div>
                      <div className="p-4 bg-destructive/20 rounded-lg">
                        <span className="text-2xl font-bold text-destructive">42</span>
                        <p className="text-xs text-muted-foreground">False Positive</p>
                      </div>
                      <div className="p-4 bg-state-relaxed/30 rounded-lg">
                        <span className="text-2xl font-bold text-state-relaxed">158</span>
                        <p className="text-xs text-muted-foreground">True Negative</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cross-validation results */}
              <div>
                <h4 className="text-sm font-medium text-foreground mb-4">Cross-Validation Results</h4>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={cvResults}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="fold" stroke="hsl(var(--muted-foreground))" />
                      <YAxis domain={[60, 80]} stroke="hsl(var(--muted-foreground))" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--popover))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Bar dataKey="accuracy" fill="hsl(var(--primary))" name="Accuracy (%)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-sm text-muted-foreground text-center mt-2">
                  Mean Accuracy: 72.2% ± 1.7% (std)
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Class Distribution */}
        <TabsContent value="distribution" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Class Distribution Analysis</CardTitle>
              <CardDescription>Examine balance between High/Low classes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-4 text-center">Valence Classes</h4>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={classDistribution}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          dataKey="value"
                        >
                          {classDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-4 mt-2">
                    <Badge className="bg-state-relaxed">High: 215 (53.8%)</Badge>
                    <Badge variant="destructive">Low: 185 (46.2%)</Badge>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-foreground mb-4 text-center">Arousal Classes</h4>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={arousalDistribution}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          dataKey="value"
                        >
                          {arousalDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-4 mt-2">
                    <Badge className="bg-state-focused text-background">High: 198 (49.5%)</Badge>
                    <Badge variant="secondary">Low: 202 (50.5%)</Badge>
                  </div>
                </div>
              </div>

              <Card className="bg-secondary/30 border-border">
                <CardHeader className="flex flex-row items-center gap-2 pb-2">
                  <CheckCircle className="w-5 h-5 text-state-relaxed" />
                  <CardTitle className="text-foreground text-base">Class Balance Assessment</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground text-sm">
                  <p>
                    Both valence and arousal classes show near-balanced distributions (~50/50), which is 
                    favorable for classification. The slight imbalance in valence (54%/46%) is within 
                    acceptable range and should not significantly bias the model.
                  </p>
                  <p className="mt-2">
                    <strong className="text-foreground">Note:</strong> If severe imbalance existed, techniques 
                    like SMOTE, class weighting, or stratified sampling would be recommended.
                  </p>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Add Label component locally
const Label = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <label className={className}>{children}</label>
);

export default Phase4AffectRecognition;
