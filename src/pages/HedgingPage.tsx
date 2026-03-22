import RiskBadge from "@/components/dashboard/RiskBadge";
import { hedgingData } from "@/data/dashboardData";
import { ChevronDown, Calendar } from "lucide-react";

const HedgingPage = () => {
  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4 mt-3">
        <div className="mb-4">
          <h2
            className="h6 fw-semibold mb-0"
            style={{ letterSpacing: "0.05em" }}
          >
            HEDGING MONITOR
          </h2>
          <p
            className="text-muted-pe mb-0"
            style={{ fontSize: "0.75rem", color: "white" }}
          >
            Shows pairs of accounts that hedge each other.
          </p>
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary btn-sm btn-pill d-flex align-items-center gap-2">
            Environment: Custom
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
        <div className="col-6 col-lg-3">
          <div className="pe-stat-card animate-fade-in">
            <div className="d-flex">
              <div>
                <img src="/public/Latency Icon.svg" style={{ width: "80px" }} />
              </div>
              <div className="ms-3">
                <p className="display-6 fw-bold mb-0 text-black">
                  {hedgingData.summary.totalAccounts}
                </p>
                <p
                  className="text-muted-pe mb-1"
                  style={{ fontSize: "0.75rem" }}
                >
                  Total Hedging Accounts
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div
            className="pe-stat-card animate-fade-in"
            style={{ animationDelay: "100ms" }}
          >
            <div className="d-flex">
              <div>
                <img src="/public/Latency Icon.svg" style={{ width: "80px" }} />
              </div>
              <div className="ms-3">
                <p className="display-6 fw-bold mb-0 text-black">
                  {hedgingData.summary.totalAccounts}
                </p>
                <p
                  className="text-muted-pe mb-1"
                  style={{ fontSize: "0.75rem" }}
                >
                  Avg. Time Difference
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div
            className="pe-stat-card animate-fade-in"
            style={{ animationDelay: "100ms" }}
          >
            <div className="d-flex">
              <div>
                <img src="/public/Latency Icon.svg" style={{ width: "80px" }} />
              </div>
              <div className="ms-3">
                <p className="display-6 fw-bold mb-0 text-black">
                  {hedgingData.summary.totalAccounts}
                </p>
                <p
                  className="text-muted-pe mb-1"
                  style={{ fontSize: "0.75rem" }}
                >
                  Most Hedged Instrument
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div
            className="pe-stat-card animate-fade-in"
            style={{ animationDelay: "100ms" }}
          >
            <div className="d-flex">
              <div>
                <img src="/public/Latency Icon.svg" style={{ width: "80px" }} />
              </div>
              <div className="ms-3">
                <p className="display-6 fw-bold mb-0 text-black">
                  {hedgingData.summary.totalAccounts}
                </p>
                <p
                  className="text-muted-pe mb-1"
                  style={{ fontSize: "0.75rem" }}
                >
                  Hedging Risk Score
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <br></br>
      {/* Hedging Table */}
      <div className="mb-4 animate-fade-in">
        {/* <h3 className="small fw-semibold mb-4">HEDGING TABLE</h3> */}
        <div className="table-responsive">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>LOGIN</th>
                <th>INSTRUMENT</th>
                <th>BUY TIME</th>
                <th>BUY VOLUME</th>
                <th>SELL TIME</th>
                <th>SELL VOLUME</th>
                <th>TIME</th>
                <th>HEDGING LEVEL</th>
              </tr>
            </thead>
            <tbody>
              {hedgingData.hedgingTable.map((row, index) => (
                <tr key={index}>
                  <td className="fw-medium">{row.login}</td>
                  <td className="text-primary-pe">{row.instrument}</td>
                  <td className="text-muted-pe">{row.buyTime}</td>
                  <td className="text-muted-pe">{row.buyVolume}</td>
                  <td className="text-muted-pe">{row.sellTime}</td>
                  <td className="text-muted-pe">{row.sellVolume}</td>
                  <td className="text-muted-pe">{row.time}</td>
                  <td>
                    <RiskBadge level={row.level} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <br></br>
      {/* Inter-Account Hedging Table */}
      <div className="animate-fade-in mt-4">
        <div className="mb-4">
          <h3 className="small fw-semibold mb-1">
            INTER-ACCOUNT HEDGING TABLE
          </h3>
          <p
            className="text-muted-pe mb-0"
            style={{ fontSize: "0.75rem", color: "white" }}
          >
            Shows pairs of accounts that hedge each other.
          </p>
        </div>
        <div className="table-responsive">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>ACCOUNT A</th>
                <th>ACCOUNT B</th>
                <th>INSTRUMENT</th>
                <th>A TRADE</th>
                <th>B TRADE</th>
                <th>TIME DIFF</th>
                <th>VOLUME MATCH</th>
                <th>HEDGE SCORE</th>
              </tr>
            </thead>
            <tbody>
              {hedgingData.interAccountTable.map((row, index) => (
                <tr key={index}>
                  <td className="fw-medium">{row.accountA}</td>
                  <td className="fw-medium">{row.accountB}</td>
                  <td className="text-primary-pe">{row.instrument}</td>
                  <td className="text-success-pe">{row.aTrade}</td>
                  <td className="text-danger-pe">{row.bTrade}</td>
                  <td className="text-muted-pe">{row.timeDiff}</td>
                  <td className="text-muted-pe">{row.volumeMatch}</td>
                  <td>
                    <RiskBadge level={row.hedgeScore} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HedgingPage;
