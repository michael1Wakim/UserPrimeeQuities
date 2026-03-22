import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Legend
} from "recharts";
import { exposureData } from "@/data/dashboardData";

const ExposureChart = () => {
  return (
    <div className="">
      <h3
        className="small fw-semibold mb-4"
        style={{ letterSpacing: "0.05em" }}
      >
        EXPOSURE HISTOGRAM
      </h3>

      <div style={{ height: "256px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={exposureData} barGap={2}>
            <XAxis
              dataKey="name"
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
              wrapperStyle={{ paddingTop: 20 }}
              formatter={(value) => (
                <span style={{ fontSize: "0.75rem", color: "#999999" }}>
                  {value}
                </span>
              )}
            />
            <Bar
              dataKey="value1"
              name="LOREM IPSUM"
              fill="#ffffff"
              radius={[2, 2, 0, 0]}
              maxBarSize={30}
            />
            <Bar
              dataKey="value2"
              name="LOREM IPSUM"
              fill="#808080"
              radius={[2, 2, 0, 0]}
              maxBarSize={30}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ExposureChart;
