import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Download, BookOpen, Database, Code, FileText } from "lucide-react";

const datasetReferences = [
  {
    title: "DEAP: A Database for Emotion Analysis using Physiological Signals",
    authors: "Koelstra, S., Muhl, C., Soleymani, M., et al.",
    journal: "IEEE Transactions on Affective Computing",
    year: 2012,
    doi: "10.1109/T-AFFC.2011.15",
    url: "https://www.eecs.qmul.ac.uk/mmv/datasets/deap/"
  }
];

const methodologyReferences = [
  {
    title: "Independent Component Analysis: Algorithms and Applications",
    authors: "Hyvärinen, A., & Oja, E.",
    journal: "Neural Networks",
    year: 2000,
    doi: "10.1016/S0893-6080(00)00026-5"
  },
  {
    title: "Artifact Subspace Reconstruction (ASR): A Novel Algorithm for Artifact Detection and Removal",
    authors: "Mullen, T., Kothe, C., Chi, Y. M., et al.",
    journal: "International IEEE/EMBS Conference",
    year: 2013,
    doi: "10.1109/EMBC.2013.6609950"
  },
  {
    title: "The Use of Power Spectral Density for the Study of Physiological Signals",
    authors: "Welch, P.",
    journal: "IEEE Transactions on Audio and Electroacoustics",
    year: 1967,
    doi: "10.1109/TAU.1967.1161901"
  }
];

const softwareReferences = [
  {
    name: "MNE-Python",
    description: "Open-source Python package for exploring, visualizing, and analyzing EEG/MEG data",
    url: "https://mne.tools/stable/index.html",
    icon: Code
  },
  {
    name: "Scikit-learn",
    description: "Machine learning library for Python with classification, regression, and clustering algorithms",
    url: "https://scikit-learn.org/",
    icon: Code
  },
  {
    name: "NumPy & SciPy",
    description: "Fundamental packages for scientific computing in Python",
    url: "https://numpy.org/",
    icon: Code
  },
  {
    name: "Recharts",
    description: "React charting library used for data visualization in this dashboard",
    url: "https://recharts.org/",
    icon: Code
  }
];

const researchPapers = [
  {
    title: "EEG-Based Emotion Recognition: A Survey of the State of the Art",
    authors: "Alarcao, S. M., & Fonseca, M. J.",
    journal: "Pattern Recognition Letters",
    year: 2019
  },
  {
    title: "A Review on Transfer Learning in EEG Signal Analysis",
    authors: "Wan, Z., Yang, R., Huang, M., et al.",
    journal: "Neurocomputing",
    year: 2021
  },
  {
    title: "Deep Learning for EEG Analysis: A Comprehensive Survey",
    authors: "Roy, Y., Banville, H., Albuquerque, I., et al.",
    journal: "Journal of Neural Engineering",
    year: 2019
  }
];

const ReferencesSection = () => {
  const handleDownloadPDF = () => {
    // Create a simple references document
    const content = `
EEG-Based Emotion Recognition Project - References

DATASET
========
${datasetReferences.map(r => `${r.authors} (${r.year}). ${r.title}. ${r.journal}. DOI: ${r.doi}`).join('\n')}

METHODOLOGY
===========
${methodologyReferences.map(r => `${r.authors} (${r.year}). ${r.title}. ${r.journal}. DOI: ${r.doi}`).join('\n')}

RESEARCH PAPERS
===============
${researchPapers.map(r => `${r.authors} (${r.year}). ${r.title}. ${r.journal}.`).join('\n')}

SOFTWARE LIBRARIES
==================
${softwareReferences.map(r => `${r.name}: ${r.description} - ${r.url}`).join('\n')}
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'references.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Dataset */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-primary" />
            <CardTitle className="text-foreground">Dataset Source</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          {datasetReferences.map((ref, idx) => (
            <div key={idx} className="p-4 bg-secondary/30 rounded-lg">
              <h4 className="font-medium text-foreground mb-2">{ref.title}</h4>
              <p className="text-sm text-muted-foreground mb-1">{ref.authors}</p>
              <p className="text-sm text-muted-foreground mb-3">
                {ref.journal}, {ref.year} • DOI: {ref.doi}
              </p>
              <Button variant="outline" size="sm" asChild>
                <a href={ref.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Visit Dataset Page
                </a>
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Methodology */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-state-focused" />
            <CardTitle className="text-foreground">Methodology References</CardTitle>
          </div>
          <CardDescription>Key papers for preprocessing and analysis methods</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {methodologyReferences.map((ref, idx) => (
            <div key={idx} className="p-3 bg-secondary/30 rounded-lg">
              <h4 className="font-medium text-foreground text-sm">{ref.title}</h4>
              <p className="text-xs text-muted-foreground">
                {ref.authors} • {ref.journal}, {ref.year}
              </p>
              <p className="text-xs text-primary mt-1">DOI: {ref.doi}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Research Papers */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-state-fatigued" />
            <CardTitle className="text-foreground">Related Research</CardTitle>
          </div>
          <CardDescription>Survey papers and related work in EEG emotion recognition</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {researchPapers.map((ref, idx) => (
            <div key={idx} className="p-3 bg-secondary/30 rounded-lg">
              <h4 className="font-medium text-foreground text-sm">{ref.title}</h4>
              <p className="text-xs text-muted-foreground">
                {ref.authors} • {ref.journal}, {ref.year}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Software */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Code className="w-5 h-5 text-state-relaxed" />
            <CardTitle className="text-foreground">Software & Libraries</CardTitle>
          </div>
          <CardDescription>Tools used in this project</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-3">
            {softwareReferences.map((ref, idx) => (
              <a 
                key={idx} 
                href={ref.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors block"
              >
                <div className="flex items-center gap-2 mb-1">
                  <ref.icon className="w-4 h-4 text-primary" />
                  <h4 className="font-medium text-foreground text-sm">{ref.name}</h4>
                  <ExternalLink className="w-3 h-3 text-muted-foreground ml-auto" />
                </div>
                <p className="text-xs text-muted-foreground">{ref.description}</p>
              </a>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Download */}
      <Card className="bg-card-gradient border-border">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-semibold text-foreground mb-1">Download References</h3>
              <p className="text-sm text-muted-foreground">
                Get a complete list of all references in text format
              </p>
            </div>
            <Button onClick={handleDownloadPDF}>
              <Download className="w-4 h-4 mr-2" />
              Download References
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReferencesSection;
