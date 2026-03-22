import { scalingData } from "@/data/dashboardData";
import { ChevronDown, Calendar } from "lucide-react";
const ScalpingPage = () => {
  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
        <div className="mb-4 mt-3">
          <h2
            className="h6 fw-semibold mb-0"
            style={{ letterSpacing: "0.05em" }}
          >
            MICRO-DURATION TRADING
          </h2>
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

      <div className="row g-4 mb-4">
        {/* Scalp Timing */}
        <div className="col-12 col-lg-7">
          <div>
            {/* <h3 className="small fw-semibold mb-4">SCALP TIMING</h3> */}
            <div className="table-responsive">
              <table className="table mb-0">
                <thead>
                  <tr>
                    <th>LOGIN ID</th>
                    <th>INSTRUMENT</th>
                    <th>TYPE</th>
                    <th>TRADES</th>
                  </tr>
                </thead>
                <tbody>
                  {scalingData.microDuration.map((row, index) => (
                    <tr key={index}>
                      <td className="fw-medium">{row.loginId}</td>
                      <td className="text-primary-pe">{row.instrument}</td>
                      <td
                        className={
                          row.type === "BUY"
                            ? "text-success-pe"
                            : "text-danger-pe"
                        }
                      >
                        {row.type}
                      </td>
                      <td className="text-muted-pe">{row.trades}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Top 10 Micro Duration Accounts */}
        <div className="col-12 col-lg-5">
          <div>
            {/* <h3 className="small fw-semibold mb-4">SCALP TIMING</h3> */}
            <div className="table-responsive">
              <table className="table mb-0">
                <thead>
                  <tr>
                    <th> TOP 10 MICRO-DURATION ACCOUNTS</th>
                  </tr>
                </thead>
                <tbody>
                  {scalingData.microDuration.map((row, index) => (
                    <tr key={index}>
                      {/* <td className="fw-medium">{row.loginId}</td> */}
                      <td
                        className="text-white"
                        style={{ textAlign: "start", color: "white" }}
                      >
                        {row.instrument}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Scalp Timing Detail */}
      <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="small fw-semibold mb-0">SCALP TIMING</h3>
          <div
            className="px-3 py-1 rounded"
            style={{ backgroundColor: "var(--pe-card-light)" }}
          >
            <span className="text-white" style={{ fontSize: "0.75rem" }}>
              USER ID: 0012
            </span>
          </div>
        </div>
        <div className="table-responsive">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>TICKET NUMBER</th>
                <th>OPEN DATE</th>
                <th>END DATE</th>
              </tr>
            </thead>
            <tbody>
              {scalingData.scalpTiming.map((row, index) => (
                <tr key={index}>
                  <td className="fw-medium">{row.ticketNumber}</td>
                  <td className="text-muted-pe">{row.openDate}</td>
                  <td className="text-muted-pe">{row.endDate}</td>
                  {/* <td>
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className="rounded-pill overflow-hidden"
                        style={{
                          width: "100px",
                          height: "8px",
                          backgroundColor: "var(--pe-card-light)"
                        }}
                      >
                        <div
                          className="h-100 rounded-pill"
                          style={{
                            width: `${row.riskScale}%`,
                            backgroundColor:
                              row.riskScale >= 50
                                ? "var(--pe-danger)"
                                : "var(--pe-primary)"
                          }}
                        />
                      </div>
                      <span className="text-muted-pe small">
                        {row.riskScale}
                      </span>
                    </div>
                  </td> */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ScalpingPage;
