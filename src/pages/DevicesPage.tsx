import { ExternalLink } from "lucide-react";
import RiskBadge from "@/components/dashboard/RiskBadge";
import { devicesData } from "@/data/dashboardData";
import { CartesianGrid } from "recharts";
import ExposureChart from "@/components/dashboard/ExposureChart";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Legend
} from "recharts";

const chartData = [
  { x: 10, ip1: 0, ip2: 0 },
  { x: 20, ip1: 100, ip2: 40 },
  { x: 30, ip1: 80, ip2: 60 },
  { x: 40, ip1: 60, ip2: 40 },
  { x: 50, ip1: 40, ip2: 20 },
  { x: 60, ip1: 20, ip2: 0 },
  { x: 70, ip1: 0, ip2: 0 }
];

const DevicesPage = () => {
  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
        <div className="mb-4 mt-3">
          <h2
            className="h6 fw-semibold mb-0"
            style={{ letterSpacing: "0.05em" }}
          >
            IP
          </h2>
        </div>
      </div>
      <div className="row  g-4 mb-4">
        {/* Shared IP Incident */}
        <div className="col-3  animate-fade-in">
          <div className="pe-stat-card">
            <p className="text-muted-pe mb-1" style={{ fontSize: "0.75rem" }}>
              SHARED IP INCIDENT
            </p>
            <p className="display-6 fw-bold mb-0">3000</p>
          </div>
        </div>
        {/* IP Section */}
        <div className="col-12 col-lg-9">
          {/* Chart */}
          <div className=" mb-3 animate-fade-in">
            <h3 className="small fw-semibold mb-4">ACCOUNTS SHARING IPS</h3>
            <div style={{ height: "192px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  {/* <CartesianGrid strokeDasharray="" stroke="#e5e7eb" /> */}
                  <XAxis
                    dataKey="x"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#999999", fontSize: 11 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#999999", fontSize: 11 }}
                  />
                  <Legend
                    wrapperStyle={{ paddingTop: 10 }}
                    formatter={(value) => (
                      <span style={{ fontSize: "0.75rem", color: "#999999" }}>
                        {value}
                      </span>
                    )}
                  />
                  <Line
                    type="monotone"
                    dataKey="ip1"
                    name="IP 1"
                    stroke="#2dd4bf"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="ip2"
                    name="IP 2"
                    stroke="#808080"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
      <div className="row  g-4 mb-4">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4 mt-3">
          <h3
            className="h6 fw-semibold mb-0"
            style={{ letterSpacing: "0.05em" }}
          >
            SUSPICIOUS IP ADDRESSES
          </h3>

          <div className="d-flex gap-2">
            <button className="btn btn-outline-secondary btn-sm btn-pill d-flex align-items-center gap-2">
              Environment: Custom
            </button>
            <button className="btn btn-outline-secondary btn-sm btn-pill d-flex align-items-center gap-2">
              Environment: Custom
            </button>
            <button className="btn btn-outline-secondary btn-sm btn-pill d-flex align-items-center gap-2">
              Environment: Custom
            </button>
          </div>
        </div>
        <div>
          <div className="table-responsive">
            <table className="table mb-0">
              <thead>
                <tr>
                  <th>IP ADDRESS</th>
                  <th>ACCOUNTS</th>
                  <th>LOCATION</th>
                  <th>TYPE</th>
                  <th>RISK</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {devicesData.suspiciousIPs.map((ip, index) => (
                  <tr key={index}>
                    <td className="fw-medium">{ip.ip}</td>
                    <td className="text-muted-pe">{ip.accounts}</td>
                    <td className="text-muted-pe">{ip.location}</td>
                    <td className="text-muted-pe">{ip.type}</td>
                    <td>
                      <RiskBadge level={ip.risk} />
                    </td>
                    <td>
                      <button className="btn btn-link p-0 text-primary-pe d-flex align-items-center gap-1">
                        view details <ExternalLink size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="row  g-4 mb-4 mt-4">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4 mt-3">
          <h3
            className="h6 fw-semibold mb-0"
            style={{ letterSpacing: "0.05em" }}
          >
            DEVICES
          </h3>
        </div>
        {/* Shared IP Incident */}
        <div className="col-3  animate-fade-in">
          <div className="pe-stat-card">
            <p className="text-muted-pe mb-1" style={{ fontSize: "0.75rem" }}>
              SHARED IP INCIDENT
            </p>
            <p className="display-6 fw-bold mb-0">3000</p>
          </div>
          <div className="pe-stat-card mt-3">
            <p className="text-muted-pe mb-1" style={{ fontSize: "0.75rem" }}>
              SHARED IP INCIDENT
            </p>
            <p className="display-6 fw-bold mb-0">3000</p>
          </div>
          <div className="pe-stat-card mt-3">
            <p className="text-muted-pe mb-1" style={{ fontSize: "0.75rem" }}>
              SHARED IP INCIDENT
            </p>
            <p className="display-6 fw-bold mb-0">3000</p>
          </div>
        </div>
        {/* IP Section */}
        <div className="col-12 col-lg-9">
          {/* Chart */}
          <div className=" mb-3 animate-fade-in">
            <h3 className="small fw-semibold mb-4">ACCOUNTS SHARING IPS</h3>
            <div className="table-responsive">
              <table className="table mb-0">
                <thead>
                  <tr>
                    <th>IP ADDRESS</th>
                    <th>ACCOUNTS</th>
                    <th>LOCATION</th>
                    <th>TYPE</th>
                  </tr>
                </thead>
                <tbody>
                  {devicesData.suspiciousIPs.map((ip, index) => (
                    <tr key={index}>
                      <td className="fw-medium">{ip.ip}</td>
                      <td className="text-muted-pe">{ip.accounts}</td>
                      <td className="text-muted-pe">{ip.location}</td>
                      <td className="text-muted-pe">{ip.type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div className="row g-4 mb-4 mt-3">
        <div className="col-12 col-lg-12">
          <ExposureChart />
        </div>
      </div>
    </div>
  );
};

export default DevicesPage;
