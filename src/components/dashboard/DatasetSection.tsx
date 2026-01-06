import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, ExternalLink, Database, Users, Zap, Music, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const datasetInfo = {
  name: "DEAP Dataset",
  subjects: 32,
  electrodes: 32,
  samplingRate: 512,
  trials: 40,
  duration: 60,
  emotions: ["Valence", "Arousal", "Dominance", "Liking"],
};

const previewData = [
  { subject: "S01", trial: 1, valence: 5.2, arousal: 6.8, dominance: 4.9 },
  { subject: "S01", trial: 2, valence: 7.1, arousal: 3.4, dominance: 6.2 },
  { subject: "S02", trial: 1, valence: 3.8, arousal: 7.9, dominance: 5.1 },
  { subject: "S02", trial: 2, valence: 8.2, arousal: 2.1, dominance: 7.8 },
  { subject: "S03", trial: 1, valence: 4.5, arousal: 5.5, dominance: 4.3 },
];

const electrodePositions = [
  "Fp1", "AF3", "F3", "F7", "FC5", "FC1", "C3", "T7",
  "CP5", "CP1", "P3", "P7", "PO3", "O1", "Oz", "Pz",
  "Fp2", "AF4", "Fz", "F4", "F8", "FC6", "FC2", "Cz",
  "C4", "T8", "CP6", "CP2", "P4", "P8", "PO4", "O2"
];

const DatasetSection = () => {
  const handleDownload = () => {
    window.open("https://drive.usercontent.google.com/download?id=1RaOPoqrRaUEjFlaWsSrW1XHLSuZfOj0a&export=download&authuser=0", "_blank");
  };

  return (
    <div className="space-y-6">
      {/* Dataset Overview */}
      <Card className="bg-card-gradient border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl text-foreground flex items-center gap-2">
                <Database className="w-6 h-6 text-primary" />
                {datasetInfo.name}
              </CardTitle>
              <CardDescription className="text-muted-foreground mt-2">
                A multimodal dataset for the analysis of human affective states
              </CardDescription>
            </div>
            <Button onClick={handleDownload} className="gap-2">
              <Download className="w-4 h-4" />
              Download Dataset
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{datasetInfo.subjects}</p>
                <p className="text-sm text-muted-foreground">Subjects</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Zap className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{datasetInfo.electrodes}</p>
                <p className="text-sm text-muted-foreground">EEG Channels</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Music className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{datasetInfo.trials}</p>
                <p className="text-sm text-muted-foreground">Stimuli/Trials</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{datasetInfo.samplingRate} Hz</p>
                <p className="text-sm text-muted-foreground">Sampling Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Signal Structure */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">EEG Signal Structure</CardTitle>
            <CardDescription>32-channel EEG recorded using BioSemi ActiveTwo system</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-foreground mb-2">Electrode Positions (10-20 System)</p>
                <div className="flex flex-wrap gap-1">
                  {electrodePositions.map((electrode) => (
                    <Badge key={electrode} variant="secondary" className="text-xs">
                      {electrode}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">Baseline Period</p>
                  <p className="text-lg font-semibold text-foreground">3 seconds</p>
                </div>
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">Trial Duration</p>
                  <p className="text-lg font-semibold text-foreground">60 seconds</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Emotional Labels (VAD)</CardTitle>
            <CardDescription>Self-reported ratings on a 1-9 scale</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Valence</p>
                  <p className="text-xs text-muted-foreground">Unpleasant → Pleasant</p>
                </div>
                <Badge className="bg-state-relaxed text-background">1-9 scale</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Arousal</p>
                  <p className="text-xs text-muted-foreground">Calm → Excited</p>
                </div>
                <Badge className="bg-state-focused text-background">1-9 scale</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Dominance</p>
                  <p className="text-xs text-muted-foreground">Submissive → Dominant</p>
                </div>
                <Badge className="bg-state-fatigued text-background">1-9 scale</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Preview */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Data Preview</CardTitle>
          <CardDescription>Sample of VAD ratings across subjects and trials</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-muted-foreground">Subject</TableHead>
                <TableHead className="text-muted-foreground">Trial</TableHead>
                <TableHead className="text-muted-foreground">Valence</TableHead>
                <TableHead className="text-muted-foreground">Arousal</TableHead>
                <TableHead className="text-muted-foreground">Dominance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {previewData.map((row, idx) => (
                <TableRow key={idx} className="border-border">
                  <TableCell className="font-medium text-foreground">{row.subject}</TableCell>
                  <TableCell className="text-foreground">{row.trial}</TableCell>
                  <TableCell>
                    <span className={`font-medium ${row.valence >= 5 ? 'text-state-relaxed' : 'text-destructive'}`}>
                      {row.valence.toFixed(1)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={`font-medium ${row.arousal >= 5 ? 'text-state-focused' : 'text-muted-foreground'}`}>
                      {row.arousal.toFixed(1)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={`font-medium ${row.dominance >= 5 ? 'text-state-fatigued' : 'text-muted-foreground'}`}>
                      {row.dominance.toFixed(1)}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default DatasetSection;
