import { useState } from "react";
import LoginPage from "./LoginPage";
import DashboardLayout from "@/components/layout/DashboardLayout";
import HomePage from "./HomePage";
import LiveDashboard from "./LiveDashboard";
import LatencyPage from "./LatencyPage";
import HedgingPage from "./HedgingPage";
import PerformancePage from "./PerformancePage";
import ScalpingPage from "./ScalpingPage";
import DevicesPage from "./DevicesPage";

const breadcrumbMap: Record<string, string> = {
  "home": "HOME",
  "live-dashboard": "LIVE DASHBOARD",
  "latency": "LATENCY",
  "hedging": "HEDGING",
  "performance": "PERFORMANCE",
  "scalping": "SCALPING",
  "devices": "DEVICES & IP",
};

const Index = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState("home");

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />;
      case "live-dashboard":
        return <LiveDashboard />;
      case "latency":
        return <LatencyPage />;
      case "hedging":
        return <HedgingPage />;
      case "performance":
        return <PerformancePage />;
      case "scalping":
        return <ScalpingPage />;
      case "devices":
        return <DevicesPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <DashboardLayout
      currentPage={currentPage}
      onNavigate={setCurrentPage}
      breadcrumb={breadcrumbMap[currentPage] || "HOME"}
    >
      {renderPage()}
    </DashboardLayout>
  );
};

export default Index;
