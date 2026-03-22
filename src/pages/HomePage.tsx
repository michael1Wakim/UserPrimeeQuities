interface HomePageProps {
  onNavigate: (page: string) => void;
}

const features = [
  {
    id: "live-dashboard",
    label: "LIVE DASHBOARD",
    icon: "Live Dashboard icon.svg"
  },
  { id: "latency", label: "LATENCY", icon: "/public/Latency Icon.svg" },
  { id: "hedging", label: "HEDGING", icon: "/public/Hedging Icon.svg" },
  {
    id: "performance",
    label: "PERFORMANCE",
    icon: "/public/Performance Icon.svg"
  },
  { id: "scalping", label: "SCALPING", icon: "/public/Scalping Icon.svg" },
  {
    id: "devices",
    label: "DEVICES & IP",
    icon: "/public/Devices & IPs Icon.svg"
  }
];

const HomePage = ({ onNavigate }: HomePageProps) => {
  return (
    <div
      // className="d-flex align-items-center justify-content-center"
      style={{
        minHeight: "calc(100vh - 100px)",
        marginTop: "-10px",
        marginRight: "-22px",
        marginLeft: "-40px",
        backgroundImage: "url('/Bacground-Image.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="container">
        <div className="p-5 row g-2 justify-content-center">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={feature.id} className="col-12 col-md-6 col-lg-4">
                <button
                  onClick={() => onNavigate(feature.id)}
                  className="pe-feature-card w-100 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="pe-feature-icon">
                    <img src={feature.icon} style={{ width: "120px" }} />
                    {/* <Icon size={48} className="text-dark" /> */}
                  </div>
                  <span className="pe-feature-label">{feature.label}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
