import { useState } from "react";
import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Database, BarChart3, Activity, Brain, Target, Sparkles, GitBranch, AlertTriangle, BookOpen, Download, Home } from "lucide-react";
import { Link } from "react-router-dom";
import DatasetSection from "@/components/dashboard/DatasetSection";
import Phase1Exploratory from "@/components/dashboard/Phase1Exploratory";
import Phase2Preprocessing from "@/components/dashboard/Phase2Preprocessing";
import Phase3FeatureExtraction from "@/components/dashboard/Phase3FeatureExtraction";
import Phase4AffectRecognition from "@/components/dashboard/Phase4AffectRecognition";
import Phase5Bonus from "@/components/dashboard/Phase5Bonus";
import PipelineOverview from "@/components/dashboard/PipelineOverview";
import LimitationsSection from "@/components/dashboard/LimitationsSection";
import ReferencesSection from "@/components/dashboard/ReferencesSection";
import DownloadSection from "@/components/dashboard/DownloadSection";

const navItems = [
  { id: "dataset", label: "Dataset", icon: Database },
  { id: "phase1", label: "Phase 1: Exploratory", icon: BarChart3 },
  { id: "phase2", label: "Phase 2: Preprocessing", icon: Activity },
  { id: "phase3", label: "Phase 3: Features", icon: Brain },
  { id: "phase4", label: "Phase 4: Recognition", icon: Target },
  { id: "phase5", label: "Phase 5: Bonus", icon: Sparkles },
  { id: "pipeline", label: "Pipeline Overview", icon: GitBranch },
  { id: "limitations", label: "Limitations", icon: AlertTriangle },
  { id: "references", label: "References", icon: BookOpen },
  { id: "download", label: "Download", icon: Download },
];

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState("dataset");

  const renderSection = () => {
    switch (activeSection) {
      case "dataset":
        return <DatasetSection />;
      case "phase1":
        return <Phase1Exploratory />;
      case "phase2":
        return <Phase2Preprocessing />;
      case "phase3":
        return <Phase3FeatureExtraction />;
      case "phase4":
        return <Phase4AffectRecognition />;
      case "phase5":
        return <Phase5Bonus />;
      case "pipeline":
        return <PipelineOverview />;
      case "limitations":
        return <LimitationsSection />;
      case "references":
        return <ReferencesSection />;
      case "download":
        return <DownloadSection />;
      default:
        return <DatasetSection />;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar className="border-r border-border">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="flex items-center gap-2 text-primary">
                <Brain className="w-5 h-5" />
                EEG Analysis Portal
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/" className="flex items-center gap-3 text-muted-foreground hover:text-foreground">
                        <Home className="w-4 h-4" />
                        Back to Home
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  {navItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        onClick={() => setActiveSection(item.id)}
                        isActive={activeSection === item.id}
                        className="cursor-pointer"
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        
        <SidebarInset className="flex-1">
          <header className="flex h-16 items-center gap-4 border-b border-border px-6">
            <SidebarTrigger />
            <h1 className="text-xl font-semibold text-foreground">
              {navItems.find(n => n.id === activeSection)?.label || "Dashboard"}
            </h1>
          </header>
          <main className="flex-1 overflow-auto p-6">
            {renderSection()}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
