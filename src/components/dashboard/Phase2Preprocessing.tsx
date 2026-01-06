import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Legend } from "recharts";
import { Info, Check, X, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Generate mock EEG signal data
const generateEEGSignal = (noisy: boolean, samples = 500) => {
  const data = [];
  for (let i = 0; i < samples; i++) {
    const t = i / 100;
    let signal = 
      Math.sin(t * 10) * 20 + // Alpha
      Math.sin(t * 25) * 10 + // Beta
      Math.sin(t * 5) * 15;   // Theta
    
    if (noisy) {
      signal += Math.sin(t * 100 * Math.PI) * 30; // 50Hz noise
      signal += (Math.random() - 0.5) * 40; // Random noise
      if (i > 100 && i < 150) signal += Math.random() * 100 - 50; // Artifact
    }
    
    data.push({ time: i, amplitude: signal });
  }
  return data;
};

// Generate PSD data
const generatePSD = (filtered: boolean) => {
  const data = [];
  for (let f = 0; f <= 60; f += 0.5) {
    let power = 0;
    
    // Theta band (4-8 Hz)
    if (f >= 4 && f <= 8) power += 80 * Math.exp(-0.5 * Math.pow((f - 6) / 1.5, 2));
    // Alpha band (8-13 Hz)
    if (f >= 8 && f <= 13) power += 120 * Math.exp(-0.5 * Math.pow((f - 10) / 2, 2));
    // Beta band (13-30 Hz)
    if (f >= 13 && f <= 30) power += 40 * Math.exp(-0.5 * Math.pow((f - 20) / 5, 2));
    
    // 50 Hz powerline noise (only in unfiltered)
    if (!filtered && f >= 48 && f <= 52) {
      power += 200 * Math.exp(-0.5 * Math.pow((f - 50) / 0.5, 2));
    }
    
    // Add some baseline noise
    power += Math.random() * 5 + 5;
    
    data.push({ frequency: f, power });
  }
  return data;
};

// ICA component data
const icaComponents = [
  { id: 1, type: "Brain", confidence: 0.95, keep: true, description: "Frontal alpha activity" },
  { id: 2, type: "Eye Blink", confidence: 0.92, keep: false, description: "Vertical EOG artifact" },
  { id: 3, type: "Brain", confidence: 0.88, keep: true, description: "Central beta rhythm" },
  { id: 4, type: "Muscle", confidence: 0.85, keep: false, description: "Temporal muscle artifact" },
  { id: 5, type: "Brain", confidence: 0.91, keep: true, description: "Occipital alpha" },
  { id: 6, type: "Eye Movement", confidence: 0.89, keep: false, description: "Horizontal EOG" },
  { id: 7, type: "Brain", confidence: 0.87, keep: true, description: "Parietal theta" },
  { id: 8, type: "Heart", confidence: 0.83, keep: false, description: "ECG artifact" },
];

const Phase2Preprocessing = () => {
  const [selectedChannel, setSelectedChannel] = useState("Fp1");
  const [showFiltered, setShowFiltered] = useState(false);
  const [asrThreshold, setAsrThreshold] = useState([20]);
  const [componentSelection, setComponentSelection] = useState(
    icaComponents.reduce((acc, c) => ({ ...acc, [c.id]: c.keep }), {} as Record<number, boolean>)
  );

  const rawSignal = useMemo(() => generateEEGSignal(true), []);
  const cleanSignal = useMemo(() => generateEEGSignal(false), []);
  const rawPSD = useMemo(() => generatePSD(false), []);
  const filteredPSD = useMemo(() => generatePSD(true), []);

  const channels = ["Fp1", "Fp2", "F3", "F4", "C3", "C4", "P3", "P4", "O1", "O2"];

  return (
    <div className="space-y-6">
      <Tabs defaultValue="filtering" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-secondary">
          <TabsTrigger value="filtering">Filtering</TabsTrigger>
          <TabsTrigger value="ica">ICA</TabsTrigger>
          <TabsTrigger value="asr">ASR</TabsTrigger>
          <TabsTrigger value="car">CAR</TabsTrigger>
        </TabsList>

        {/* Filtering */}
        <TabsContent value="filtering" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-foreground">Bandpass & Notch Filtering</CardTitle>
                  <CardDescription>Apply 0.5-45 Hz bandpass and 50 Hz notch filter</CardDescription>
                </div>
                <Select value={selectedChannel} onValueChange={setSelectedChannel}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Channel" />
                  </SelectTrigger>
                  <SelectContent>
                    {channels.map(ch => (
                      <SelectItem key={ch} value={ch}>{ch}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Filter settings */}
              <div className="flex flex-wrap gap-4">
                <Badge variant="secondary" className="text-sm py-1 px-3">
                  Notch: 50 Hz
                </Badge>
                <Badge variant="secondary" className="text-sm py-1 px-3">
                  Highpass: 0.5 Hz
                </Badge>
                <Badge variant="secondary" className="text-sm py-1 px-3">
                  Lowpass: 45 Hz
                </Badge>
              </div>

              {/* Toggle */}
              <div className="flex items-center space-x-2">
                <Switch 
                  id="show-filtered" 
                  checked={showFiltered}
                  onCheckedChange={setShowFiltered}
                />
                <Label htmlFor="show-filtered">Show Filtered Signal</Label>
              </div>

              {/* Signal comparison */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Raw Signal</h4>
                  <div className="h-[200px] bg-secondary/30 rounded-lg p-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={rawSignal}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
                        <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
                        <Line type="monotone" dataKey="amplitude" stroke="hsl(var(--destructive))" dot={false} strokeWidth={1} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Filtered Signal</h4>
                  <div className="h-[200px] bg-secondary/30 rounded-lg p-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={cleanSignal}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
                        <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
                        <Line type="monotone" dataKey="amplitude" stroke="hsl(var(--state-relaxed))" dot={false} strokeWidth={1} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* PSD comparison */}
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Power Spectral Density</h4>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis 
                        dataKey="frequency" 
                        stroke="hsl(var(--muted-foreground))"
                        label={{ value: 'Frequency (Hz)', position: 'bottom', fill: 'hsl(var(--muted-foreground))' }}
                      />
                      <YAxis stroke="hsl(var(--muted-foreground))" label={{ value: 'Power (μV²/Hz)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--popover))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Legend />
                      <Area type="monotone" data={rawPSD} dataKey="power" name="Before Filtering" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive) / 0.2)" />
                      <Area type="monotone" data={filteredPSD} dataKey="power" name="After Filtering" stroke="hsl(var(--state-relaxed))" fill="hsl(var(--state-relaxed) / 0.2)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              <CardTitle className="text-foreground text-base">Filtering Explanation</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-2">
              <p><strong className="text-foreground">50 Hz Notch Filter:</strong> Removes power-line interference visible as a sharp peak at 50 Hz in the raw PSD.</p>
              <p><strong className="text-foreground">0.5-45 Hz Bandpass:</strong> Preserves relevant EEG frequency bands (delta to gamma) while removing DC drift and high-frequency noise.</p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ICA */}
        <TabsContent value="ica" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Independent Component Analysis</CardTitle>
              <CardDescription>Identify and reject artifact components</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {icaComponents.map((component) => (
                  <div 
                    key={component.id} 
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      componentSelection[component.id] 
                        ? 'border-state-relaxed/50 bg-state-relaxed/5' 
                        : 'border-destructive/50 bg-destructive/5'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        componentSelection[component.id] ? 'bg-state-relaxed/20' : 'bg-destructive/20'
                      }`}>
                        {componentSelection[component.id] ? (
                          <Check className="w-5 h-5 text-state-relaxed" />
                        ) : (
                          <X className="w-5 h-5 text-destructive" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">IC{component.id} - {component.type}</p>
                        <p className="text-sm text-muted-foreground">{component.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={component.type === "Brain" ? "default" : "destructive"}>
                        {(component.confidence * 100).toFixed(0)}% confidence
                      </Badge>
                      <Switch 
                        checked={componentSelection[component.id]}
                        onCheckedChange={(checked) => 
                          setComponentSelection(prev => ({ ...prev, [component.id]: checked }))
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex gap-4">
                <Button variant="outline" onClick={() => setComponentSelection(
                  icaComponents.reduce((acc, c) => ({ ...acc, [c.id]: c.type === "Brain" }), {})
                )}>
                  Auto-Select Brain Components
                </Button>
                <Button>Apply ICA Rejection</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              <CardTitle className="text-foreground text-base">ICA Justification</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>Components are classified using spatial topography and temporal characteristics:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li><strong className="text-foreground">Eye Blinks:</strong> Frontal concentration, large amplitude deflections</li>
                <li><strong className="text-foreground">Muscle:</strong> High-frequency activity, peripheral electrode focus</li>
                <li><strong className="text-foreground">Heart:</strong> Regular periodic pattern matching heart rate</li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ASR */}
        <TabsContent value="asr" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Artifact Subspace Reconstruction</CardTitle>
              <CardDescription>Automatically detect and reconstruct noisy segments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-foreground">ASR Cutoff Threshold: {asrThreshold[0]}</Label>
                <p className="text-sm text-muted-foreground mb-4">
                  Standard deviations from clean reference data
                </p>
                <Slider 
                  value={asrThreshold} 
                  onValueChange={setAsrThreshold}
                  min={5}
                  max={50}
                  step={1}
                  className="w-full max-w-md"
                />
              </div>

              {/* Before/After comparison */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-state-fatigued" />
                    <h4 className="text-sm font-medium text-foreground">Before ASR</h4>
                  </div>
                  <div className="h-[200px] bg-secondary/30 rounded-lg p-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={rawSignal}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
                        <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
                        <Line type="monotone" dataKey="amplitude" stroke="hsl(var(--state-fatigued))" dot={false} strokeWidth={1} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Check className="w-4 h-4 text-state-relaxed" />
                    <h4 className="text-sm font-medium text-foreground">After ASR</h4>
                  </div>
                  <div className="h-[200px] bg-secondary/30 rounded-lg p-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={cleanSignal}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
                        <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
                        <Line type="monotone" dataKey="amplitude" stroke="hsl(var(--state-relaxed))" dot={false} strokeWidth={1} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <Button>Apply ASR Correction</Button>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              <CardTitle className="text-foreground text-base">ASR Parameters</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>ASR identifies segments where signal variance exceeds the threshold compared to clean baseline data:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li><strong className="text-foreground">Lower threshold (5-15):</strong> More aggressive cleaning, may remove brain signal</li>
                <li><strong className="text-foreground">Higher threshold (25-50):</strong> Conservative, retains more data but keeps some artifacts</li>
                <li><strong className="text-foreground">Recommended (20):</strong> Balance between artifact removal and signal preservation</li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        {/* CAR */}
        <TabsContent value="car" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Common Average Referencing</CardTitle>
              <CardDescription>Re-reference EEG signals to reduce common noise</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-secondary/30 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">CAR Formula:</strong> V<sub>CAR</sub>(i) = V<sub>raw</sub>(i) - (1/N) × Σ V<sub>raw</sub>(j)
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Each electrode's signal is referenced to the average of all electrodes, removing common noise present across all channels.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2">Original Reference</h4>
                  <div className="h-[200px] bg-secondary/30 rounded-lg p-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={rawSignal.slice(0, 200)}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
                        <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
                        <Line type="monotone" dataKey="amplitude" stroke="hsl(var(--muted-foreground))" dot={false} strokeWidth={1} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2">After CAR</h4>
                  <div className="h-[200px] bg-secondary/30 rounded-lg p-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={cleanSignal.slice(0, 200)}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
                        <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
                        <Line type="monotone" dataKey="amplitude" stroke="hsl(var(--primary))" dot={false} strokeWidth={1} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <Button>Apply CAR</Button>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              <CardTitle className="text-foreground text-base">Why Use CAR?</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <ul className="list-disc list-inside space-y-2">
                <li><strong className="text-foreground">Reduces common-mode noise:</strong> Electrical interference affecting all channels equally</li>
                <li><strong className="text-foreground">Enhances localized activity:</strong> Brain activity specific to certain regions becomes more prominent</li>
                <li><strong className="text-foreground">Standard practice:</strong> Widely used in EEG research for its simplicity and effectiveness</li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Phase2Preprocessing;
