import { useState } from "react";
import { Users } from "lucide-react";

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage = ({ onLogin }: LoginPageProps) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div
      className="pe-login-container"
      style={{
        // minHeight: "calc(100vh)",
        backgroundImage: "url('/Backgroun-with-Logo-Icon.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      {/* Left Panel */}
      <div className="pe-login-left">
        {/* Logo */}
        <div
          className="position-absolute top-0 start-4 p-4 d-flex align-items-center gap-2"
          style={{ marginTop: 0 }}
        >
          <img
            src="public/Logo Icon.svg"
            style={{ filter: "invert(1)", width: "60px" }}
          />

          <div
            className="d-flex flex-column custom_border_left p-2"
            style={{ lineHeight: "1.2" }}
          >
            <span className="fw-bold" style={{ letterSpacing: "0.1em" }}>
              PRIME
            </span>
            <span className="fw-bold" style={{ letterSpacing: "0.1em" }}>
              EQUITIES
            </span>
          </div>
        </div>

        {/* Vertical Line */}
        <div className="pe-login-divider d-none d-lg-block" />

        <div className="mx-auto" style={{ maxWidth: "24rem", width: "100%" }}>
          {/* User Icon */}
          <div className="pe-login-icon">
            {/* <Users size={40} className="text-dark" /> */}
            <img
              src="/public/Login icon and users.svg"
              style={{ width: "60px" }}
            />
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                className="form-control text-center py-3"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <input
                type="password"
                className="form-control text-center py-3"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn btn-login w-100 py-3 mb-3 mt-4"
            >
              Log In
            </button>

            <div className="d-flex justify-content-between align-items-center">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="remember"
                  defaultChecked
                />
                <label
                  className="form-check-label small text-white"
                  htmlFor="remember"
                >
                  Remember me
                </label>
              </div>
              <button
                type="button"
                className="btn btn-link p-0 small text-white text-decoration-none"
              >
                Forgot Password?
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Right Panel */}
      <div className="pe-login-right d-none d-lg-flex">
        <div
          className="position-relative welcome_class px-5"
          style={{ zIndex: 1 }}
        >
          <h1 className="display-4 fw-bold" style={{ lineHeight: 1.1 }}>
            Welcome
            <br />
            Back.
          </h1>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
