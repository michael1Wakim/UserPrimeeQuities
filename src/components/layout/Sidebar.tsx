import {
  Home,
  BarChart3,
  Gauge,
  FolderCog,
  TrendingUp,
  ListOrdered,
  Settings2,
  CreditCard,
  Settings,
  LogOut,
  Menu
} from "lucide-react";
import { menuItems, bottomMenuItems } from "@/data/dashboardData";

const iconMap: Record<string, React.ElementType> = {
  Home,
  BarChart3,
  Gauge,
  FolderCog,
  TrendingUp,
  ListOrdered,
  Settings2,
  CreditCard,
  Settings
};

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar = ({
  currentPage,
  onNavigate,
  isOpen,
  onToggle
}: SidebarProps) => {
  return (
    <aside
      className={`pe-sidebar ${isOpen ? "open" : ""}`}
      style={{
        // position: "absolute",
        // left: "50%",
        // top: "50%",
        // transform: "translate(-50%, -50%)",
        // width: "192px",
        // height: "384px",
        backgroundImage: "url('/Bacground-Burger-Menu.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
        // opacity: 0.05,
        // pointerEvents: "none"
      }}
    >
      {/* Logo */}
      <div className="pe-sidebar-logo">
        <button
          onClick={onToggle}
          className="btn btn-link p-0 d-lg-none text-white me-2"
        >
          <Menu size={24} />
        </button>
        <img
          src="/public/Logo Icon.svg"
          style={{ filter: "invert(1)", width: "60px" }}
        />
        <div
          className="d-flex flex-column custom_border_left "
          style={{ lineHeight: "1.2" }}
        >
          <span className="fw-bold" style={{ letterSpacing: "0.1em" }}>
            &nbsp; PRIME
          </span>
          <span className="fw-bold" style={{ letterSpacing: "0.1em" }}>
            &nbsp; EQUITIES
          </span>
        </div>
      </div>

      {/* Risk Management Label */}
      <div className="pe-sidebar-label">Risk Management</div>

      {/* Main Navigation */}
      <nav className="pe-sidebar-nav">
        {/* Background arrow decoration */}

        <ul className="list-unstyled position-relative" style={{ zIndex: 1 }}>
          {menuItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`pe-sidebar-nav-item ${isActive ? "active" : ""}`}
                >
                  <img src={item.icon} style={{ width: "30px" }} />
                  {/* <Icon size={20} /> */}
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Navigation */}
      <div className="pe-sidebar-bottom">
        {bottomMenuItems.map((item) => {
          const Icon = iconMap[item.icon];
          return (
            <button key={item.id} className="pe-sidebar-nav-item">
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
        <button className="pe-sidebar-nav-item">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
