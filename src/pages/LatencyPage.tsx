import { ChevronDown, Calendar } from "lucide-react";
import RiskBadge from "@/components/dashboard/RiskBadge";
import { latencyAccounts } from "@/data/dashboardData";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from "recharts";
import StatCardSecond from "@/components/dashboard/StatCardSecond";
import { overviewStats } from "@/data/dashboardData";
import { CartesianGrid } from "recharts";
const timeData = [
  { time: "08:00", value: 20 },
  { time: "09:00", value: 35 },
  { time: "10:00", value: 25 },
  { time: "11:00", value: 45 },
  { time: "12:00", value: 30 },
  { time: "13:00", value: 50 },
  { time: "14:00", value: 40 },
  { time: "15:00", value: 35 },
  { time: "16:00", value: 28 }
];

const LatencyPage = () => {
  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4 mt-3">
        <h2 className="h6 fw-semibold mb-0" style={{ letterSpacing: "0.05em" }}>
          LOGIN RISK DASHBOARD
        </h2>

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
      <div className="line-margin"></div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
        <h2 className="h6 fw-semibold mb-0" style={{ letterSpacing: "0.05em" }}>
          LOGIN RISK SUMMARY
        </h2>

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

      <div className="row g-3 mb-4">
        {overviewStats.map((stat) => (
          <div key={stat.id} className="col-12 col-sm-6 col-lg-3">
            <StatCardSecond {...stat} />
          </div>
        ))}
      </div>

      {/* Login Risk Summary Card */}
      <br></br>
      <br></br>
      {/* Chart */}
      <div className="mb-4 animate-fade-in">
        <h3 className="small fw-semibold mb-4 mt-4">
          POTENTIAL ABUSES OVER TIME
        </h3>
        <div style={{ height: "192px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={timeData}>
              <CartesianGrid strokeDasharray="" stroke="#e5e7eb" />
              <XAxis
                dataKey="time"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#999999", fontSize: 11 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#999999", fontSize: 11 }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#2dd4bf"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <br></br>
      <br></br>

      {/* Account List Table */}
      <div className="animate-fade-in">
        <h3 className="small fw-semibold mb-4">ACCOUNT LIST</h3>
        <div className="table-responsive">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>LOGIN ID</th>
                <th># ABUSES</th>
                <th>VPS ASN</th>
                <th>VPS LOCATION</th>
                <th>RISK</th>
              </tr>
            </thead>
            <tbody>
              {latencyAccounts.map((account, index) => (
                <tr key={index}>
                  <td className="fw-medium">{account.loginId}</td>
                  <td className="text-muted-pe">{account.abuses}</td>
                  <td className="text-muted-pe">{account.vpsAsn}</td>
                  <td className="text-muted-pe">{account.vpsLocation}</td>
                  <td>
                    <RiskBadge level={account.risk} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <br></br>
      <br></br>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4 mt-3">
        <h2 className="h6 fw-semibold mb-0" style={{ letterSpacing: "0.05em" }}>
          TITLE
        </h2>

        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary btn-sm btn-pill d-flex align-items-center gap-2">
            Environment: Custom
          </button>
        </div>
      </div>
      <div className="animate-fade-in">
        <div className="table-responsive">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>TICKET NUMBER</th>
                <th>OPEN DATE</th>
                <th>END DATE</th>
                <th>RISK SCALE</th>
              </tr>
            </thead>
            <tbody>
              {latencyAccounts.map((account, index) => (
                <tr key={index}>
                  <td className="fw-medium">{account.loginId}</td>
                  <td className="text-muted-pe">{account.abuses}</td>
                  <td className="text-muted-pe">{account.vpsAsn}</td>
                  <td className="text-muted-pe">{account.vpsLocation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LatencyPage;
