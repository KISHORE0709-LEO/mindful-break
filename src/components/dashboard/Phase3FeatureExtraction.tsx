import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";
import { Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Generate PSD data for different bands
const generateBandPSD = () => {
  const data = [];
  for (let f = 0; f <= 50; f += 0.5) {
    let theta = 0, alpha = 0, beta = 0, gamma = 0;
    
    // Theta (4-8 Hz)
    if (f >= 2 && f <= 10) theta = 50 * Math.exp(-0.5 * Math.pow((f - 6) / 1.5, 2));
    // Alpha (8-13 Hz)
    if (f >= 6 && f <= 16) alpha = 80 * Math.exp(-0.5 * Math.pow((f - 10) / 2, 2));
    // Beta (13-30 Hz)
    if (f >= 10 && f <= 35) beta = 30 * Math.exp(-0.5 * Math.pow((f - 20) / 5, 2));
    // Gamma (30-45 Hz)
    if (f >= 25 && f <= 50) gamma = 15 * Math.exp(-0.5 * Math.pow((f - 38) / 4, 2));
    
    data.push({ frequency: f, theta, alpha, beta, gamma });
  }
  return data;
};

// Band power by electrode
const generateElectrodeBandPower = () => {
  const electrodes = ["Fp1", "Fp2", "F3", "F4", "C3", "C4", "P3", "P4", "O1", "O2"];
  return electrodes.map(electrode => ({
    electrode,
    theta: 10 + Math.random() * 30,
    alpha: 20 + Math.random() * 50,
    beta: 15 + Math.random() * 25,
    gamma: 5 + Math.random() * 15,
  }));
};

// Baseline vs trial comparison
const generateBaselineTrialComparison = () => {
  const bands = ["Theta", "Alpha", "Beta", "Gamma"];
  return bands.map(band => ({
    band,
    baseline: 20 + Math.random() * 30,
    trial: 30 + Math.random() * 40,
    difference: Math.random() * 20 - 10,
  }));
};

// Radar chart data for multi-electrode comparison
const generateRadarData = () => {
  const electrodes = ["Fp1", "F3", "C3", "P3", "O1", "O2", "P4", "C4", "F4", "Fp2"];
  return electrodes.map(electrode => ({
    electrode,
    alpha: Math.random() * 100,
    beta: Math.random() * 80,
    theta: Math.random() * 60,
  }));
};

const psdData = generateBandPSD();
const electrodePower = generateElectrodeBandPower();
const baselineTrialData = generateBaselineTrialComparison();
const radarData = generateRadarData();

const Phase3FeatureExtraction = () => {
  const [selectedElectrode, setSelectedElectrode] = useState("all");
  const [selectedBand, setSelectedBand] = useState("all");

  const electrodes = ["all", "Fp1", "Fp2", "F3", "F4", "C3", "C4", "P3", "P4", "O1", "O2"];
  const bands = ["all", "theta", "alpha", "beta", "gamma"];

  return (
    <div className="space-y-6">
      <Tabs defaultValue="segmentation" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-secondary">
          <TabsTrigger value="segmentation">Baseline & Trial Segmentation</TabsTrigger>
          <TabsTrigger value="psd">Power Spectral Density</TabsTrigger>
        </TabsList>

        {/* Segmentation */}
        <TabsContent value="segmentation" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Baseline vs Trial Analysis</CardTitle>
              <CardDescription>Compare resting-state baseline with stimulus-evoked activity</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-4 bg-secondary/30 rounded-lg">
                  <h4 className="font-medium text-foreground mb-2">Segmentation Parameters</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Baseline Duration:</span>
                      <span className="text-foreground">3 seconds (pre-stimulus)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Trial Duration:</span>
                      <span className="text-foreground">60 seconds</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Epoch Length:</span>
                      <span className="text-foreground">2 seconds (50% overlap)</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-secondary/30 rounded-lg">
                  <h4 className="font-medium text-foreground mb-2">Purpose of Baseline Correction</h4>
                  <p className="text-sm text-muted-foreground">
                    Subtracting baseline activity normalizes for individual differences in resting EEG, 
                    allowing focus on stimulus-related changes rather than absolute power levels.
                  </p>
                </div>
              </div>

              {/* Band power comparison */}
              <div>
                <h4 className="text-sm font-medium text-foreground mb-4">Band Power: Baseline vs Trial</h4>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={baselineTrialData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="band" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" label={{ value: 'Power (μV²)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--popover))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Legend />
                      <Bar dataKey="baseline" fill="hsl(var(--muted))" name="Baseline" />
                      <Bar dataKey="trial" fill="hsl(var(--primary))" name="Trial" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Difference analysis */}
              <div className="grid md:grid-cols-4 gap-4">
                {baselineTrialData.map((item) => (
                  <Card key={item.band} className="bg-secondary/30 border-border">
                    <CardContent className="pt-4">
                      <p className="text-sm text-muted-foreground">{item.band} Band</p>
                      <p className={`text-2xl font-bold ${item.difference > 0 ? 'text-state-relaxed' : 'text-destructive'}`}>
                        {item.difference > 0 ? '+' : ''}{item.difference.toFixed(1)}%
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.difference > 0 ? 'Increased' : 'Decreased'} during trial
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* PSD Analysis */}
        <TabsContent value="psd" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <CardTitle className="text-foreground">Power Spectral Density Analysis</CardTitle>
                  <CardDescription>Frequency-domain representation using Welch's method</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Select value={selectedElectrode} onValueChange={setSelectedElectrode}>
                    <SelectTrigger className="w-[120px]">
                      <SelectValue placeholder="Electrode" />
                    </SelectTrigger>
                    <SelectContent>
                      {electrodes.map(e => (
                        <SelectItem key={e} value={e}>{e === "all" ? "All Electrodes" : e}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={selectedBand} onValueChange={setSelectedBand}>
                    <SelectTrigger className="w-[120px]">
                      <SelectValue placeholder="Band" />
                    </SelectTrigger>
                    <SelectContent>
                      {bands.map(b => (
                        <SelectItem key={b} value={b}>{b === "all" ? "All Bands" : b.charAt(0).toUpperCase() + b.slice(1)}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* PSD Curve */}
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Frequency Spectrum</h4>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={psdData} margin={{ top: 10, right: 30, left: 0, bottom: 30 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis 
                        dataKey="frequency" 
                        stroke="hsl(var(--muted-foreground))"
                        label={{ value: 'Frequency (Hz)', position: 'bottom', fill: 'hsl(var(--muted-foreground))' }}
                      />
                      <YAxis 
                        stroke="hsl(var(--muted-foreground))" 
                        label={{ value: 'Power (μV²/Hz)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--popover))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Legend />
                      {(selectedBand === "all" || selectedBand === "theta") && (
                        <Area type="monotone" dataKey="theta" name="Theta (4-8 Hz)" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                      )}
                      {(selectedBand === "all" || selectedBand === "alpha") && (
                        <Area type="monotone" dataKey="alpha" name="Alpha (8-13 Hz)" stroke="hsl(var(--state-relaxed))" fill="hsl(var(--state-relaxed))" fillOpacity={0.3} />
                      )}
                      {(selectedBand === "all" || selectedBand === "beta") && (
                        <Area type="monotone" dataKey="beta" name="Beta (13-30 Hz)" stroke="hsl(var(--state-focused))" fill="hsl(var(--state-focused))" fillOpacity={0.3} />
                      )}
                      {(selectedBand === "all" || selectedBand === "gamma") && (
                        <Area type="monotone" dataKey="gamma" name="Gamma (30-45 Hz)" stroke="hsl(var(--state-fatigued))" fill="hsl(var(--state-fatigued))" fillOpacity={0.3} />
                      )}
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Band definitions */}
              <div className="grid md:grid-cols-4 gap-4">
                <Card className="bg-[#8b5cf6]/10 border-[#8b5cf6]/30">
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-[#8b5cf6]" />
                      <p className="font-medium text-foreground">Theta (4-8 Hz)</p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Associated with drowsiness, memory encoding, and emotional processing
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-state-relaxed/10 border-state-relaxed/30">
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-state-relaxed" />
                      <p className="font-medium text-foreground">Alpha (8-13 Hz)</p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Relaxed wakefulness, eyes-closed rest, reduced with attention
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-state-focused/10 border-state-focused/30">
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-state-focused" />
                      <p className="font-medium text-foreground">Beta (13-30 Hz)</p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Active thinking, focus, alertness, motor planning
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-state-fatigued/10 border-state-fatigued/30">
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-state-fatigued" />
                      <p className="font-medium text-foreground">Gamma (30-45 Hz)</p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Higher cognitive functions, perception, consciousness
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Electrode comparison */}
              <div>
                <h4 className="text-sm font-medium text-foreground mb-4">Band Power by Electrode</h4>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={electrodePower}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="electrode" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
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
              </div>

              {/* Radar comparison */}
              <div>
                <h4 className="text-sm font-medium text-foreground mb-4">Spatial Distribution (Radar View)</h4>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="hsl(var(--border))" />
                      <PolarAngleAxis dataKey="electrode" stroke="hsl(var(--muted-foreground))" />
                      <PolarRadiusAxis stroke="hsl(var(--muted-foreground))" />
                      <Radar name="Alpha" dataKey="alpha" stroke="hsl(var(--state-relaxed))" fill="hsl(var(--state-relaxed))" fillOpacity={0.3} />
                      <Radar name="Beta" dataKey="beta" stroke="hsl(var(--state-focused))" fill="hsl(var(--state-focused))" fillOpacity={0.3} />
                      <Radar name="Theta" dataKey="theta" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                      <Legend />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              <CardTitle className="text-foreground text-base">PSD Computation Details</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>Power Spectral Density computed using <strong className="text-foreground">Welch's method</strong>:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li><strong className="text-foreground">Window:</strong> Hanning window (2 seconds)</li>
                <li><strong className="text-foreground">Overlap:</strong> 50% between segments</li>
                <li><strong className="text-foreground">FFT size:</strong> 512 points</li>
                <li><strong className="text-foreground">Output:</strong> Power in μV²/Hz for each frequency bin</li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Phase3FeatureExtraction;
