import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, Legend, ReferenceLine } from "recharts";
import { Info } from "lucide-react";

// Mock data for 2D Arousal-Valence plot
const generateAVData = () => {
  const regions = [
    { name: "HVHA", vMin: 5, vMax: 9, aMin: 5, aMax: 9, color: "#22c55e" },
    { name: "HVLA", vMin: 5, vMax: 9, aMin: 1, aMax: 5, color: "#3b82f6" },
    { name: "LVHA", vMin: 1, vMax: 5, aMin: 5, aMax: 9, color: "#f97316" },
    { name: "LVLA", vMin: 1, vMax: 5, aMin: 1, aMax: 5, color: "#8b5cf6" },
  ];
  
  const data: any[] = [];
  for (let i = 0; i < 40; i++) {
    const region = regions[Math.floor(Math.random() * 4)];
    data.push({
      valence: region.vMin + Math.random() * (region.vMax - region.vMin),
      arousal: region.aMin + Math.random() * (region.aMax - region.aMin),
      stimulus: `S${i + 1}`,
      region: region.name,
      color: region.color,
    });
  }
  return data;
};

// Mock VAD bar chart data
const generateVADData = () => {
  const data = [];
  for (let i = 1; i <= 10; i++) {
    data.push({
      stimulus: `Stimulus ${i}`,
      valence: 3 + Math.random() * 5,
      arousal: 2 + Math.random() * 6,
      dominance: 4 + Math.random() * 4,
    });
  }
  return data;
};

// Correlation matrix data
const correlationData = [
  { x: "Valence", y: "Valence", value: 1.0 },
  { x: "Valence", y: "Arousal", value: 0.23 },
  { x: "Valence", y: "Dominance", value: 0.68 },
  { x: "Arousal", y: "Valence", value: 0.23 },
  { x: "Arousal", y: "Arousal", value: 1.0 },
  { x: "Arousal", y: "Dominance", value: 0.31 },
  { x: "Dominance", y: "Valence", value: 0.68 },
  { x: "Dominance", y: "Arousal", value: 0.31 },
  { x: "Dominance", y: "Dominance", value: 1.0 },
];

const avData = generateAVData();
const vadData = generateVADData();

const Phase1Exploratory = () => {
  const [selectedView, setSelectedView] = useState("stimuli");

  const getCorrelationColor = (value: number) => {
    if (value === 1) return "bg-primary";
    if (value > 0.5) return "bg-state-relaxed";
    if (value > 0.2) return "bg-state-focused";
    return "bg-muted";
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="av-plot" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-secondary">
          <TabsTrigger value="av-plot">2D Arousal-Valence</TabsTrigger>
          <TabsTrigger value="vad-bars">VAD Bar Charts</TabsTrigger>
          <TabsTrigger value="correlation">Correlation Analysis</TabsTrigger>
        </TabsList>

        {/* 2D Arousal-Valence Plot */}
        <TabsContent value="av-plot" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">2D Emotional Space</CardTitle>
              <CardDescription>All 40 stimuli plotted in Arousal-Valence space</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[500px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 40, left: 40 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      type="number" 
                      dataKey="valence" 
                      name="Valence" 
                      domain={[1, 9]}
                      label={{ value: 'Valence (Unpleasant → Pleasant)', position: 'bottom', fill: 'hsl(var(--muted-foreground))' }}
                      stroke="hsl(var(--muted-foreground))"
                    />
                    <YAxis 
                      type="number" 
                      dataKey="arousal" 
                      name="Arousal" 
                      domain={[1, 9]}
                      label={{ value: 'Arousal (Calm → Excited)', angle: -90, position: 'left', fill: 'hsl(var(--muted-foreground))' }}
                      stroke="hsl(var(--muted-foreground))"
                    />
                    <ReferenceLine x={5} stroke="hsl(var(--muted-foreground))" strokeDasharray="5 5" />
                    <ReferenceLine y={5} stroke="hsl(var(--muted-foreground))" strokeDasharray="5 5" />
                    <Tooltip 
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-popover border border-border p-3 rounded-lg shadow-lg">
                              <p className="font-medium text-foreground">{data.stimulus}</p>
                              <p className="text-sm text-muted-foreground">Region: {data.region}</p>
                              <p className="text-sm">Valence: {data.valence.toFixed(2)}</p>
                              <p className="text-sm">Arousal: {data.arousal.toFixed(2)}</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Scatter data={avData}>
                      {avData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
              
              {/* Region Legend */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="flex items-center gap-2 p-3 bg-secondary/50 rounded-lg">
                  <div className="w-4 h-4 rounded-full bg-state-relaxed" />
                  <div>
                    <p className="font-medium text-foreground text-sm">HVHA</p>
                    <p className="text-xs text-muted-foreground">Happy, Excited</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-secondary/50 rounded-lg">
                  <div className="w-4 h-4 rounded-full bg-state-focused" />
                  <div>
                    <p className="font-medium text-foreground text-sm">HVLA</p>
                    <p className="text-xs text-muted-foreground">Calm, Content</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-secondary/50 rounded-lg">
                  <div className="w-4 h-4 rounded-full bg-state-fatigued" />
                  <div>
                    <p className="font-medium text-foreground text-sm">LVHA</p>
                    <p className="text-xs text-muted-foreground">Angry, Stressed</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-secondary/50 rounded-lg">
                  <div className="w-4 h-4 rounded-full bg-[#8b5cf6]" />
                  <div>
                    <p className="font-medium text-foreground text-sm">LVLA</p>
                    <p className="text-xs text-muted-foreground">Sad, Bored</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              <CardTitle className="text-foreground text-base">Interpretation</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>The 2D emotional space shows the distribution of stimuli across four quadrants:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li><strong className="text-foreground">HVHA (High Valence, High Arousal)</strong>: Stimuli evoking positive, high-energy emotions like excitement and joy</li>
                <li><strong className="text-foreground">HVLA (High Valence, Low Arousal)</strong>: Stimuli evoking calm, positive emotions like contentment and relaxation</li>
                <li><strong className="text-foreground">LVHA (Low Valence, High Arousal)</strong>: Stimuli evoking negative, high-energy emotions like anger and fear</li>
                <li><strong className="text-foreground">LVLA (Low Valence, Low Arousal)</strong>: Stimuli evoking negative, low-energy emotions like sadness and boredom</li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        {/* VAD Bar Charts */}
        <TabsContent value="vad-bars" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-foreground">VAD Ratings Distribution</CardTitle>
                  <CardDescription>Interactive bar charts showing Valence, Arousal, and Dominance ratings</CardDescription>
                </div>
                <Select value={selectedView} onValueChange={setSelectedView}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="View by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="stimuli">By Stimulus</SelectItem>
                    <SelectItem value="participant">By Participant</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={vadData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey="stimulus" 
                      angle={-45}
                      textAnchor="end"
                      interval={0}
                      stroke="hsl(var(--muted-foreground))"
                      tick={{ fontSize: 10 }}
                    />
                    <YAxis domain={[0, 9]} stroke="hsl(var(--muted-foreground))" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--popover))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                      labelStyle={{ color: 'hsl(var(--foreground))' }}
                    />
                    <Legend />
                    <Bar dataKey="valence" fill="hsl(var(--state-relaxed))" name="Valence" />
                    <Bar dataKey="arousal" fill="hsl(var(--state-focused))" name="Arousal" />
                    <Bar dataKey="dominance" fill="hsl(var(--state-fatigued))" name="Dominance" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              <CardTitle className="text-foreground text-base">Key Observations</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <ul className="list-disc list-inside space-y-2">
                <li><strong className="text-foreground">Stimulus 3</strong> shows the highest valence rating, suggesting it evokes the most positive emotional response</li>
                <li><strong className="text-foreground">Stimulus 7</strong> triggers the highest arousal, indicating high excitement or activation</li>
                <li>Dominance ratings are generally more consistent across stimuli, suggesting participants felt similar levels of control</li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Correlation Analysis */}
        <TabsContent value="correlation" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Correlation Matrix (Pearson)</CardTitle>
              <CardDescription>Correlations between Valence, Arousal, and Dominance dimensions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center">
                <div className="grid grid-cols-4 gap-1">
                  <div className="w-24 h-12" />
                  {["Valence", "Arousal", "Dominance"].map(label => (
                    <div key={label} className="w-24 h-12 flex items-center justify-center text-sm font-medium text-foreground">
                      {label}
                    </div>
                  ))}
                  {["Valence", "Arousal", "Dominance"].map(row => (
                    <>
                      <div key={`label-${row}`} className="w-24 h-24 flex items-center justify-center text-sm font-medium text-foreground">
                        {row}
                      </div>
                      {["Valence", "Arousal", "Dominance"].map(col => {
                        const item = correlationData.find(d => d.x === row && d.y === col);
                        const value = item?.value || 0;
                        return (
                          <div 
                            key={`${row}-${col}`} 
                            className={`w-24 h-24 flex items-center justify-center text-lg font-bold rounded-lg ${getCorrelationColor(value)} transition-all hover:scale-105 cursor-pointer`}
                            title={`${row} vs ${col}: r = ${value.toFixed(2)}`}
                          >
                            <span className={value > 0.5 ? "text-background" : "text-foreground"}>
                              {value.toFixed(2)}
                            </span>
                          </div>
                        );
                      })}
                    </>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-secondary/30 border-border">
                  <CardContent className="pt-4">
                    <h4 className="font-medium text-foreground mb-2">Strong Correlation: Valence ↔ Dominance</h4>
                    <p className="text-sm text-muted-foreground">
                      r = 0.68 indicates that participants who rated stimuli as more pleasant also felt more in control. 
                      This aligns with psychological research showing positive emotions are associated with feelings of agency.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-secondary/30 border-border">
                  <CardContent className="pt-4">
                    <h4 className="font-medium text-foreground mb-2">Weak Correlation: Valence ↔ Arousal</h4>
                    <p className="text-sm text-muted-foreground">
                      r = 0.23 shows these dimensions are relatively independent. 
                      This validates the 2D circumplex model where valence and arousal represent orthogonal emotional dimensions.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Phase1Exploratory;
