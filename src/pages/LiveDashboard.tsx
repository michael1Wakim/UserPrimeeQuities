import { ChevronDown, Calendar } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import PNLTable from "@/components/dashboard/PNLTable";
import TradeCardBig from "@/components/dashboard/TradeCardBig";
import ExposureChart from "@/components/dashboard/ExposureChart";
import {
  overviewStats,
  topWinners,
  topLosers,
  tradeStats
} from "@/data/dashboardData";

const LiveDashboard = () => {
  return (
    <div>
      {/* Header Controls */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
        <h2 className="h6 fw-semibold mb-0" style={{ letterSpacing: "0.05em" }}>
          OVERVIEW
        </h2>

        <div className="d-flex gap-2 flex-wrap">
          <button className="btn btn-outline-secondary btn-sm btn-pill d-flex align-items-center gap-2">
            COMPANY LIST
            <ChevronDown size={16} />
          </button>
          {/* 
          <button className="btn btn-dark btn-sm btn-pill">Custom</button> */}

          <button className="btn btn-outline-secondary btn-sm btn-pill d-flex align-items-center gap-2">
            <Calendar size={16} />
            Nov 1 - Nov 18, 2025
            <ChevronDown size={16} />
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="row g-3 mb-4">
        {overviewStats.map((stat) => (
          <div key={stat.id} className="col-12 col-sm-6 col-lg-3">
            <StatCard {...stat} />
          </div>
        ))}
      </div>
      <div className="line-margin"></div>

      {/* Charts Row */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-lg-6">
          <ExposureChart />
        </div>

        <div className="col-12 col-lg-6">
          <h3
            className="small fw-semibold mb-3"
            style={{ letterSpacing: "0.05em" }}
          >
            TRADE
          </h3>
          <TradeCardBig
            label="Total Trade"
            percentage={tradeStats.totalTrade.percentage}
            value={tradeStats.totalTrade.value}
            change={tradeStats.totalTrade.change}
            label1="Total Trade / hour"
            percentage1={tradeStats.totalTradePerHour.percentage}
            value1={tradeStats.totalTradePerHour.value}
            change1={tradeStats.totalTradePerHour.change}
          />
        </div>
      </div>
      <div className="line-margin"></div>
      {/* Winners & Losers */}
      <div className="row g-4">
        <div className="col-12 col-lg-6">
          <div>
            <PNLTable title="TOP 10 WINNERS" data={topWinners} type="winners" />
          </div>
        </div>
        <div className="col-12 col-lg-6">
          <div>
            <PNLTable title="TOP 10 LOOSERS" data={topLosers} type="losers" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveDashboard;
