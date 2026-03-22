interface PNLTableProps {
  title: string;
  data: Array<{ id: string; name: string; pnl: number }>;
  type: "winners" | "losers";
}

const PNLTable = ({ title, data, type }: PNLTableProps) => {
  const maxPnl = Math.max(...data.map((d) => Math.abs(d.pnl)));
  const isWinners = type === "winners";

  return (
    <div className="animate-fade-in">
      <h3
        className="small fw-semibold mb-3"
        style={{ letterSpacing: "0.05em" }}
      >
        {title}
      </h3>

      <div>
        <div className="d-flex justify-content-between px-2 pb-2 small ">
          <span>ID</span>
          <span>Net PNL</span>
        </div>

        {data.map((item, index) => (
          <div
            key={item.id}
            className="d-flex align-items-center gap-3 py-2 px-2 rounded"
            style={{
              animationDelay: `${index * 50}ms`,
              transition: "background-color 0.2s"
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "rgba(45, 45, 45, 0.5)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            <span
              className=""
              style={{
                fontSize: "0.75rem",
                fontWeight: 500,
                minWidth: "100px"
              }}
            >
              {item.name}
            </span>

            <div className="flex-grow-1 pe-progress">
              <div
                className={`pe-progress-bar ${
                  isWinners ? "primary" : "danger"
                }`}
                style={{ width: `${(Math.abs(item.pnl) / maxPnl) * 100}%` }}
              />
            </div>

            <span
              // className={`fw-medium ${
              //   isWinners ? "text-primary-pe" : "text-danger-pe"
              // }`}
              style={{
                fontSize: "0.75rem",
                minWidth: "40px",
                textAlign: "right"
              }}
            >
              {item.pnl}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PNLTable;
