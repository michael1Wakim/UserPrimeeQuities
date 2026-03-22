import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
  breadcrumb: string;
}

const DashboardLayout = ({
  children,
  currentPage,
  onNavigate,
  breadcrumb
}: DashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div>
      {sidebarOpen && (
        <div
          className="pe-sidebar-overlay d-lg-none"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar
        currentPage={currentPage}
        onNavigate={(page) => {
          onNavigate(page);
          setSidebarOpen(false);
        }}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="pe-main-content">
        <Header
          breadcrumb={breadcrumb}
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="pe-page-content">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
