import { Search, Menu } from "lucide-react";

interface HeaderProps {
  breadcrumb: string;
  onMenuToggle: () => void;
}

const Header = ({ breadcrumb, onMenuToggle }: HeaderProps) => {
  return (
    <header className="pe-header">
      <div className="d-flex align-items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="btn btn-link p-0 d-lg-none text-muted-pe"
        >
          <Menu size={24} />
        </button>
        <span className="pe-breadcrumb">
          HOME / <span>{breadcrumb}</span>
        </span>
      </div>

      <div className="d-flex align-items-center gap-3">
        <div className="pe-search d-none d-md-block">
          <Search size={18} />
          <input
            type="text"
            className="form-controls"
            style={{
              backgroundColor: "white",
              color: "black"
            }}
            placeholder="Search here"
          />
        </div>

        <div className="d-flex align-items-center gap-3">
          <div className="pe-avatar">AH</div>
          <div className="d-none d-sm-block">
            <p className="mb-0 small fw-medium">Allen Harvey</p>
            <p className="mb-0 text-muted-pe" style={{ fontSize: "0.75rem" }}>
              Admin
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
