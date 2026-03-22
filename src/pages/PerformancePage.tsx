import { ChevronDown, Calendar } from "lucide-react";
import RiskBadge from "@/components/dashboard/RiskBadge";
import { performanceData } from "@/data/dashboardData";

const PerformancePage = () => {
  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
        <div className="mb-4 mt-3">
          <h2
            className="h6 fw-semibold mb-0"
            style={{ letterSpacing: "0.05em" }}
          >
            ACCOUNTS
          </h2>
          <p
            className="text-muted-pe mb-0"
            style={{ fontSize: "0.75rem", color: "white" }}
          >
            Risky accounts by profitability on deposits.
          </p>
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary btn-sm btn-pill d-flex align-items-center gap-2">
            <Calendar size={16} />
            Nov 1 - Nov 18, 2025
            <ChevronDown size={16} />
          </button>
          <button className="btn btn-outline-secondary btn-sm btn-pill d-flex align-items-center gap-2">
            <Calendar size={16} />
            Nov 1 - Nov 18, 2025
            <ChevronDown size={16} />
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div></div>
          <div className="pe-stat-card animate-fade-in text-center">
            <p className="display-6 fw-bold mb-0 text-black">
              {performanceData.summary.riskyAccounts}
            </p>
            <p
              className="text-muted-pe mb-1"
              style={{ fontSize: "0.75rem", color: "red" }}
            >
              RISKY ACCOUNTS
            </p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div
            className="pe-stat-card animate-fade-in text-center"
            style={{ animationDelay: "100ms" }}
          >
            <p className="display-6 fw-bold mb-0 text-black">
              {performanceData.summary.riskyAccounts}%
            </p>
            <p className="text-muted-pe mb-1" style={{ fontSize: "0.75rem" }}>
              AVG PROFITABILITY
            </p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div
            className="pe-stat-card animate-fade-in text-center"
            style={{ animationDelay: "200ms" }}
          >
            <p className="display-6 fw-bold mb-0 text-black">
              {performanceData.summary.riskyAccounts}%
            </p>
            <p
              className="text-muted-pe mb-1"
              style={{ fontSize: "0.75rem", color: "green" }}
            >
              MAX PROFITABILITY
            </p>
          </div>
        </div>
      </div>

      <div className="row g-3 mb-4 mt-3">
        <div className="col">
          <div
            className="animate-fade-in text-center"
            style={{ backgroundColor: "red", borderRadius: "5px" }}
          >
            <p className="text-muted-pe mb-1 p-1" style={{ color: "white" }}>
              {">="}100%
            </p>
          </div>
        </div>
        <div className="col">
          <div
            className="animate-fade-in text-center"
            style={{ backgroundColor: "green", borderRadius: "5px" }}
          >
            <p className="text-muted-pe mb-1 p-1" style={{ color: "white" }}>
              {">="}100%
            </p>
          </div>
        </div>
        <div className="col">
          <div
            className="animate-fade-in text-center"
            style={{ backgroundColor: "yellow", borderRadius: "5px" }}
          >
            <p className="text-muted-pe mb-1 p-1" style={{ color: "white" }}>
              {">="}100%
            </p>
          </div>
        </div>
        <div className="col">
          <div
            className="animate-fade-in text-center"
            style={{ backgroundColor: "blue", borderRadius: "5px" }}
          >
            <p className="text-muted-pe mb-1 p-1" style={{ color: "white" }}>
              {">="}100%
            </p>
          </div>
        </div>
        <div className="col">
          <div
            className="animate-fade-in text-center"
            style={{ backgroundColor: "orange", borderRadius: "5px" }}
          >
            <p className="text-muted-pe mb-1 p-1" style={{ color: "white" }}>
              {">="}100%
            </p>
          </div>
        </div>
        <div className="col">
          <div
            className="animate-fade-in text-center"
            style={{ backgroundColor: "red", borderRadius: "5px" }}
          >
            <p className="text-muted-pe mb-1 p-1" style={{ color: "white" }}>
              {">="}100%
            </p>
          </div>
        </div>
        <div className="col">
          <div
            className="animate-fade-in text-center"
            style={{ backgroundColor: "red", borderRadius: "5px" }}
          >
            <p className="text-muted-pe mb-1 p-1" style={{ color: "white" }}>
              {">="}100%
            </p>
          </div>
        </div>
        <div className="col">
          <div
            className="animate-fade-in text-center"
            style={{ backgroundColor: "red", borderRadius: "5px" }}
          >
            <p className="text-muted-pe mb-1 p-1" style={{ color: "white" }}>
              {">="}100%
            </p>
          </div>
        </div>
      </div>

      <br></br>
      {/* Accounts Table */}
      <div className="animate-fade-in">
        <div className="table-responsive">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>ACCOUNT ID</th>
                <th>DEPOSITS</th>
                <th>PNL</th>
                <th>PROFITABILITY</th>
                <th>RISK SCORE</th>
                <th>ROUTING</th>
              </tr>
            </thead>
            <tbody>
              {performanceData.accounts.map((account, index) => (
                <tr key={index}>
                  <td className="fw-medium">{account.accountId}</td>
                  <td className="text-muted-pe">{account.deposits}</td>
                  <td className="text-success-pe">{account.pnl}</td>
                  <td className="text-primary-pe fw-medium">
                    {account.profitability}
                  </td>
                  <td>
                    <RiskBadge level={account.riskScore} />
                  </td>
                  <td className="text-muted-pe">{account.routing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PerformancePage;
