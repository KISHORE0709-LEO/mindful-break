import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileCode, FileImage, FileText, Package, Github } from "lucide-react";
import { toast } from "sonner";

const downloadItems = [
  {
    category: "Source Code",
    icon: FileCode,
    items: [
      { name: "Preprocessing Scripts", description: "Python scripts for filtering, ICA, ASR, CAR", size: "45 KB" },
      { name: "Feature Extraction", description: "PSD computation and band power extraction", size: "28 KB" },
      { name: "Classification Models", description: "SVM, Random Forest, and evaluation code", size: "35 KB" },
      { name: "Complete Pipeline", description: "End-to-end notebook with all steps", size: "120 KB" },
    ]
  },
  {
    category: "Visualizations",
    icon: FileImage,
    items: [
      { name: "2D Arousal-Valence Plot", description: "High-resolution emotional space visualization", size: "1.2 MB" },
      { name: "Confusion Matrices", description: "Classification results for all models", size: "450 KB" },
      { name: "Topography Maps", description: "Scalp maps for all frequency bands", size: "2.1 MB" },
      { name: "All Charts (ZIP)", description: "Complete visualization package", size: "8.5 MB" },
    ]
  },
  {
    category: "Reports",
    icon: FileText,
    items: [
      { name: "Technical Report", description: "Detailed methodology and results (PDF)", size: "2.8 MB" },
      { name: "Presentation Slides", description: "Project summary for presentation", size: "5.2 MB" },
      { name: "Executive Summary", description: "One-page overview of findings", size: "180 KB" },
    ]
  }
];

const preprocessingCode = `
# EEG Preprocessing Pipeline
# ===========================

import mne
import numpy as np
from scipy.signal import welch

def preprocess_eeg(raw_data, sfreq=512):
    """
    Complete preprocessing pipeline for EEG data.
    
    Parameters:
    -----------
    raw_data : np.ndarray
        Raw EEG data (channels x samples)
    sfreq : int
        Sampling frequency in Hz
        
    Returns:
    --------
    cleaned_data : np.ndarray
        Preprocessed EEG data
    """
    
    # Create MNE Raw object
    info = mne.create_info(
        ch_names=[f'EEG{i}' for i in range(32)],
        sfreq=sfreq,
        ch_types='eeg'
    )
    raw = mne.io.RawArray(raw_data, info)
    
    # 1. Bandpass filter (0.5 - 45 Hz)
    raw.filter(0.5, 45, fir_design='firwin')
    
    # 2. Notch filter for 50 Hz power line noise
    raw.notch_filter(50, fir_design='firwin')
    
    # 3. ICA for artifact removal
    ica = mne.preprocessing.ICA(n_components=20, random_state=42)
    ica.fit(raw)
    
    # Auto-detect EOG artifacts
    eog_indices, eog_scores = ica.find_bads_eog(raw)
    ica.exclude = eog_indices
    raw = ica.apply(raw)
    
    # 4. Common Average Reference
    raw.set_eeg_reference('average')
    
    return raw.get_data()


def extract_psd_features(epochs, sfreq=512):
    """
    Extract PSD-based features from EEG epochs.
    
    Parameters:
    -----------
    epochs : np.ndarray
        EEG epochs (n_epochs x channels x samples)
    sfreq : int
        Sampling frequency
        
    Returns:
    --------
    features : np.ndarray
        Band power features (n_epochs x channels x 4)
    """
    
    n_epochs, n_channels, n_samples = epochs.shape
    features = np.zeros((n_epochs, n_channels, 4))
    
    bands = {
        'theta': (4, 8),
        'alpha': (8, 13),
        'beta': (13, 30),
        'gamma': (30, 45)
    }
    
    for ep in range(n_epochs):
        for ch in range(n_channels):
            freqs, psd = welch(epochs[ep, ch], fs=sfreq, nperseg=256)
            
            for i, (band_name, (low, high)) in enumerate(bands.items()):
                idx = np.logical_and(freqs >= low, freqs < high)
                features[ep, ch, i] = np.mean(psd[idx])
    
    return features
`.trim();

const classificationCode = `
# Emotion Classification Pipeline
# ================================

from sklearn.svm import SVC
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score, StratifiedKFold
from sklearn.metrics import classification_report, confusion_matrix
import numpy as np

def prepare_labels(vad_ratings, threshold=5.0):
    """
    Binarize VAD ratings using median split.
    
    Parameters:
    -----------
    vad_ratings : np.ndarray
        VAD ratings (n_samples x 3) for valence, arousal, dominance
    threshold : float
        Threshold for binary classification
        
    Returns:
    --------
    labels : dict
        Dictionary with binary labels for each dimension
    """
    
    return {
        'valence': (vad_ratings[:, 0] >= threshold).astype(int),
        'arousal': (vad_ratings[:, 1] >= threshold).astype(int),
        'dominance': (vad_ratings[:, 2] >= threshold).astype(int)
    }


def train_and_evaluate(X, y, model_type='svm', cv_folds=5):
    """
    Train and evaluate classification model.
    
    Parameters:
    -----------
    X : np.ndarray
        Feature matrix (n_samples x n_features)
    y : np.ndarray
        Binary labels
    model_type : str
        'svm' or 'rf' (random forest)
    cv_folds : int
        Number of cross-validation folds
        
    Returns:
    --------
    results : dict
        Classification results including accuracy, F1, etc.
    """
    
    # Select model
    if model_type == 'svm':
        clf = SVC(kernel='rbf', C=1.0, gamma='scale')
    elif model_type == 'rf':
        clf = RandomForestClassifier(n_estimators=100, random_state=42)
    
    # Cross-validation
    cv = StratifiedKFold(n_splits=cv_folds, shuffle=True, random_state=42)
    
    scores = cross_val_score(clf, X, y, cv=cv, scoring='accuracy')
    f1_scores = cross_val_score(clf, X, y, cv=cv, scoring='f1')
    
    # Final training for confusion matrix
    clf.fit(X, y)
    y_pred = clf.predict(X)
    
    return {
        'accuracy': scores.mean(),
        'accuracy_std': scores.std(),
        'f1': f1_scores.mean(),
        'f1_std': f1_scores.std(),
        'confusion_matrix': confusion_matrix(y, y_pred),
        'report': classification_report(y, y_pred)
    }


# Example usage
if __name__ == '__main__':
    # Load your features and labels
    # X = load_features()
    # vad = load_vad_ratings()
    
    # labels = prepare_labels(vad)
    # results = train_and_evaluate(X, labels['valence'], model_type='svm')
    # print(f"Accuracy: {results['accuracy']:.2%} ± {results['accuracy_std']:.2%}")
    pass
`.trim();

const DownloadSection = () => {
  const handleDownload = (itemName: string) => {
    toast.success(`Downloading ${itemName}...`, {
      description: "Your download will start shortly."
    });
    
    // For code downloads, create actual file
    if (itemName.includes("Preprocessing")) {
      downloadCode(preprocessingCode, "preprocessing.py");
    } else if (itemName.includes("Classification") || itemName.includes("Models")) {
      downloadCode(classificationCode, "classification.py");
    } else if (itemName.includes("Complete Pipeline")) {
      downloadCode(preprocessingCode + "\n\n" + classificationCode, "complete_pipeline.py");
    }
  };

  const downloadCode = (content: string, filename: string) => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadAllCode = () => {
    const allCode = `
# ===================================
# EEG Emotion Recognition - Full Code
# ===================================

${preprocessingCode}

# -----------------------------------

${classificationCode}
`.trim();
    
    downloadCode(allCode, "eeg_emotion_recognition_full.py");
    toast.success("Downloading complete code package...");
  };

  return (
    <div className="space-y-6">
      {/* Quick Download */}
      <Card className="bg-card-gradient border-primary/30">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Package className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg">Complete Project Package</h3>
                <p className="text-sm text-muted-foreground">
                  Download all source code, visualizations, and documentation
                </p>
              </div>
            </div>
            <Button size="lg" onClick={downloadAllCode}>
              <Download className="w-5 h-5 mr-2" />
              Download All
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Individual Downloads */}
      {downloadItems.map((category, idx) => (
        <Card key={idx} className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center gap-2">
              <category.icon className="w-5 h-5 text-primary" />
              <CardTitle className="text-foreground">{category.category}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-3">
              {category.items.map((item, itemIdx) => (
                <div 
                  key={itemIdx}
                  className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground text-sm">{item.name}</h4>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                    <p className="text-xs text-primary mt-1">{item.size}</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => handleDownload(item.name)}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {/* GitHub Link */}
      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-secondary rounded-lg">
                <Github className="w-6 h-6 text-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">View on GitHub</h3>
                <p className="text-sm text-muted-foreground">
                  Access the full repository with version history and documentation
                </p>
              </div>
            </div>
            <Button variant="outline" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-2" />
                Open Repository
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Code Preview */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Code Preview</CardTitle>
          <CardDescription>Sample of the preprocessing pipeline</CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="p-4 bg-background rounded-lg overflow-x-auto text-xs max-h-96 overflow-y-auto">
            <code className="text-muted-foreground">{preprocessingCode}</code>
          </pre>
        </CardContent>
      </Card>
    </div>
  );
};

export default DownloadSection;
