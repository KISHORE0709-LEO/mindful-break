import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from "recharts";
import { Info } from "lucide-react";

// Scalp topography positions (simplified 2D representation)
const electrodePositions: Record<string, { x: number; y: number }> = {
  Fp1: { x: 35, y: 10 }, Fp2: { x: 65, y: 10 },
  F7: { x: 15, y: 30 }, F3: { x: 35, y: 30 }, Fz: { x: 50, y: 30 }, F4: { x: 65, y: 30 }, F8: { x: 85, y: 30 },
  T7: { x: 10, y: 50 }, C3: { x: 30, y: 50 }, Cz: { x: 50, y: 50 }, C4: { x: 70, y: 50 }, T8: { x: 90, y: 50 },
  P7: { x: 15, y: 70 }, P3: { x: 35, y: 70 }, Pz: { x: 50, y: 70 }, P4: { x: 65, y: 70 }, P8: { x: 85, y: 70 },
  O1: { x: 35, y: 90 }, Oz: { x: 50, y: 90 }, O2: { x: 65, y: 90 },
};

// Generate random power values for topography
const generateTopographyData = (band: string) => {
  const data: Record<string, number> = {};
  Object.keys(electrodePositions).forEach(electrode => {
    let basePower = Math.random() * 50 + 20;
    // Add some band-specific patterns
    if (band === "alpha" && (electrode.startsWith("O") || electrode.startsWith("P"))) {
      basePower += 30; // Alpha prominent in occipital
    }
    if (band === "beta" && (electrode.startsWith("F") || electrode.startsWith("C"))) {
      basePower += 20; // Beta prominent in frontal/central
    }
    data[electrode] = basePower;
  });
  return data;
};

// Subject variability data
const subjectVariability = Array.from({ length: 10 }, (_, i) => ({
  subject: `S${String(i + 1).padStart(2, '0')}`,
  alpha: 30 + Math.random() * 40,
  beta: 20 + Math.random() * 30,
  theta: 15 + Math.random() * 25,
  accuracy: 60 + Math.random() * 25,
}));

// Preprocessing comparison
const preprocessingComparison = [
  { step: "Raw", snr: 2.1, artifacts: 45 },
  { step: "Filtered", snr: 4.5, artifacts: 35 },
  { step: "ICA", snr: 6.2, artifacts: 15 },
  { step: "ASR", snr: 7.8, artifacts: 5 },
  { step: "CAR", snr: 8.5, artifacts: 3 },
];

// Emotion-band trends
const emotionBandTrends = [
  { emotion: "Happy", theta: 25, alpha: 45, beta: 60, gamma: 35 },
  { emotion: "Sad", theta: 40, alpha: 30, beta: 25, gamma: 15 },
  { emotion: "Angry", theta: 35, alpha: 20, beta: 70, gamma: 45 },
  { emotion: "Calm", theta: 30, alpha: 65, beta: 20, gamma: 10 },
  { emotion: "Excited", theta: 20, alpha: 25, beta: 55, gamma: 50 },
  { emotion: "Bored", theta: 50, alpha: 40, beta: 15, gamma: 8 },
];

const Phase5Bonus = () => {
  const [selectedBand, setSelectedBand] = useState("alpha");
  const topographyData = generateTopographyData(selectedBand);

  const getColorForPower = (power: number) => {
    const normalized = (power - 20) / 60; // Normalize to 0-1
    const r = Math.round(normalized * 255);
    const g = Math.round((1 - normalized) * 100);
    const b = Math.round((1 - normalized) * 255);
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="topography" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-secondary">
          <TabsTrigger value="topography">Brain Topography</TabsTrigger>
          <TabsTrigger value="trends">Band Power Trends</TabsTrigger>
          <TabsTrigger value="insights">Additional Insights</TabsTrigger>
        </TabsList>

        {/* Topography */}
        <TabsContent value="topography" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-foreground">Scalp Topography Maps</CardTitle>
                  <CardDescription>Spatial distribution of band power across electrodes</CardDescription>
                </div>
                <Select value={selectedBand} onValueChange={setSelectedBand}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="theta">Theta (4-8 Hz)</SelectItem>
                    <SelectItem value="alpha">Alpha (8-13 Hz)</SelectItem>
                    <SelectItem value="beta">Beta (13-30 Hz)</SelectItem>
                    <SelectItem value="gamma">Gamma (30-45 Hz)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center">
                {/* Scalp outline */}
                <div className="relative w-80 h-96 bg-secondary/30 rounded-full border-2 border-border">
                  {/* Nose indicator */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-muted-foreground" />
                  
                  {/* Electrodes */}
                  {Object.entries(electrodePositions).map(([electrode, pos]) => {
                    const power = topographyData[electrode];
                    return (
                      <div
                        key={electrode}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
                        style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                      >
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-transform group-hover:scale-125"
                          style={{ 
                            backgroundColor: getColorForPower(power),
                            color: power > 50 ? 'white' : 'black'
                          }}
                        >
                          {electrode}
                        </div>
                        {/* Tooltip */}
                        <div className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity bg-popover border border-border px-2 py-1 rounded text-xs whitespace-nowrap z-10">
                          {power.toFixed(1)} μV²
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Color scale */}
                <div className="mt-6 flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">Low Power</span>
                  <div className="w-48 h-4 rounded" style={{
                    background: 'linear-gradient(to right, rgb(0, 100, 255), rgb(128, 50, 128), rgb(255, 0, 0))'
                  }} />
                  <span className="text-sm text-muted-foreground">High Power</span>
                </div>
              </div>

              <Card className="mt-6 bg-secondary/30 border-border">
                <CardHeader className="flex flex-row items-center gap-2 pb-2">
                  <Info className="w-5 h-5 text-primary" />
                  <CardTitle className="text-foreground text-base">Interpretation</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground text-sm">
                  {selectedBand === "alpha" && (
                    <p>Alpha power is typically highest in <strong className="text-foreground">occipital and parietal</strong> regions, 
                    associated with relaxed wakefulness and reduced visual processing.</p>
                  )}
                  {selectedBand === "beta" && (
                    <p>Beta activity is prominent in <strong className="text-foreground">frontal and central</strong> areas, 
                    reflecting active thinking, motor planning, and cognitive engagement.</p>
                  )}
                  {selectedBand === "theta" && (
                    <p>Theta rhythms show <strong className="text-foreground">frontal midline</strong> activation during 
                    memory tasks and emotional processing.</p>
                  )}
                  {selectedBand === "gamma" && (
                    <p>Gamma activity, associated with higher cognitive functions, typically shows 
                    <strong className="text-foreground">widespread frontal</strong> distribution during complex tasks.</p>
                  )}
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Trends */}
        <TabsContent value="trends" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Band Power Across Emotions</CardTitle>
              <CardDescription>How different frequency bands correlate with emotional states</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={emotionBandTrends}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="emotion" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" label={{ value: 'Relative Power (%)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--popover))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Bar dataKey="theta" name="Theta" fill="#8b5cf6" />
                    <Bar dataKey="alpha" name="Alpha" fill="hsl(var(--state-relaxed))" />
                    <Bar dataKey="beta" name="Beta" fill="hsl(var(--state-focused))" />
                    <Bar dataKey="gamma" name="Gamma" fill="hsl(var(--state-fatigued))" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <Card className="bg-secondary/30 border-border">
                  <CardContent className="pt-4">
                    <h4 className="font-medium text-foreground mb-2">Key Finding: Beta & Arousal</h4>
                    <p className="text-sm text-muted-foreground">
                      High-arousal emotions (Angry, Excited) show elevated beta and gamma power, 
                      consistent with increased cognitive and motor activation.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-secondary/30 border-border">
                  <CardContent className="pt-4">
                    <h4 className="font-medium text-foreground mb-2">Key Finding: Alpha & Valence</h4>
                    <p className="text-sm text-muted-foreground">
                      Positive emotions (Happy, Calm) show higher alpha power, suggesting relaxed 
                      and comfortable mental states.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Additional Insights */}
        <TabsContent value="insights" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Effect of Preprocessing</CardTitle>
              <CardDescription>Signal quality improvement through pipeline stages</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={preprocessingComparison}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="step" stroke="hsl(var(--muted-foreground))" />
                    <YAxis yAxisId="left" stroke="hsl(var(--state-relaxed))" label={{ value: 'SNR (dB)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--state-relaxed))' }} />
                    <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--destructive))" label={{ value: 'Artifacts (%)', angle: 90, position: 'insideRight', fill: 'hsl(var(--destructive))' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--popover))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Line yAxisId="left" type="monotone" dataKey="snr" name="Signal-to-Noise Ratio" stroke="hsl(var(--state-relaxed))" strokeWidth={2} />
                    <Line yAxisId="right" type="monotone" dataKey="artifacts" name="Artifact %" stroke="hsl(var(--destructive))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Subject-wise Variability</CardTitle>
              <CardDescription>Inter-subject differences in band power and classification accuracy</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subjectVariability}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="subject" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--popover))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Bar dataKey="alpha" name="Alpha Power" fill="hsl(var(--state-relaxed))" />
                    <Bar dataKey="beta" name="Beta Power" fill="hsl(var(--state-focused))" />
                    <Bar dataKey="accuracy" name="Classification Acc. (%)" fill="hsl(var(--primary))" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Significant inter-subject variability is observed, highlighting the challenge of 
                building subject-independent emotion recognition models.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Phase5Bonus;
