import "../styles/chart.css";

export default function WeeklyChart({ data }) {
  return (
    <div className="chart-box">
      <h3 style={{ marginBottom: "10px" }}>Weekly Progress</h3>

      {data.map((item) => (
        <div className="chart-row" key={item.day}>
          <div className="chart-label">{item.day}</div>

          <div className="chart-bar">
            <div
              className="chart-bar-fill"
              style={{ width: `${item.value * 100}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}
