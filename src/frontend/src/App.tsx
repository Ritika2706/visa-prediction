import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, Clock, FileSpreadsheet, Globe } from "lucide-react";
import { useState } from "react";
import AnalyticsTab from "./components/AnalyticsTab";
import EstimatorTab from "./components/EstimatorTab";
import HistoricalDataTab from "./components/HistoricalDataTab";

export default function App() {
  const [activeTab, setActiveTab] = useState("estimator");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-xs sticky top-0 z-50">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
              <Globe className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-base font-700 text-foreground leading-tight tracking-tight">
                VisaPredict
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block leading-none">
                AI-Powered Processing Time Estimator
              </p>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-accent text-accent-foreground border border-border">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Live Predictions
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* Tab Navigation */}
          <TabsList className="grid grid-cols-3 w-full max-w-xl mb-8 bg-secondary border border-border h-11">
            <TabsTrigger
              value="estimator"
              data-ocid="nav.estimator.tab"
              className="flex items-center gap-2 text-sm font-medium data-[state=active]:bg-card data-[state=active]:shadow-xs data-[state=active]:text-foreground"
            >
              <Clock className="w-4 h-4" />
              <span>Estimator</span>
            </TabsTrigger>
            <TabsTrigger
              value="analytics"
              data-ocid="nav.analytics.tab"
              className="flex items-center gap-2 text-sm font-medium data-[state=active]:bg-card data-[state=active]:shadow-xs data-[state=active]:text-foreground"
            >
              <BarChart3 className="w-4 h-4" />
              <span>Analytics</span>
            </TabsTrigger>
            <TabsTrigger
              value="history"
              data-ocid="nav.history.tab"
              className="flex items-center gap-2 text-sm font-medium data-[state=active]:bg-card data-[state=active]:shadow-xs data-[state=active]:text-foreground"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Historical Data</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="estimator">
            <EstimatorTab />
          </TabsContent>

          <TabsContent value="analytics">
            <AnalyticsTab />
          </TabsContent>

          <TabsContent value="history">
            <HistoricalDataTab />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-5">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with{" "}
            <span className="text-destructive">♥</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-2 hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      <Toaster />
    </div>
  );
}
