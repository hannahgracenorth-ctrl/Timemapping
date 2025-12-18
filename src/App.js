import { useState } from "react";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const HOURS = Array.from({ length: 24 }, (_, i) => `${i}:00`);

const COLORS = {
  Sleep: "#4B5563", // dark gray
  Class: "#3B82F6", // blue
  Study: "#10B981", // green
  Work: "#F59E0B", // yellow
  Personal: "#8B5CF6", // purple
  Free: "#FFFFFF", // white
};

const emptyGrid = () => ({});

export default function WeeklyTimeMap() {
  const [mode, setMode] = useState("Actual");
  const [grids, setGrids] = useState({
    Actual: emptyGrid(),
    Ideal: emptyGrid(),
  });
  const [active, setActive] = useState("Free");

  const toggleCell = (day, hour) => {
    const key = `${day}-${hour}`;
    setGrids({
      ...grids,
      [mode]: { ...grids[mode], [key]: active },
    });
  };

  const totals = Object.keys(COLORS).reduce((acc, cat) => {
    acc[cat] = Object.values(grids[mode]).filter((v) => v === cat).length;
    return acc;
  }, {});

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1
        style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "10px" }}
      >
        Weekly Time Map (Interactive)
      </h1>

      {/* Mode Toggle */}
      <div style={{ marginBottom: "10px" }}>
        {["Actual", "Ideal"].map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            style={{
              padding: "6px 12px",
              marginRight: "8px",
              border: "1px solid black",
              backgroundColor: mode === m ? "black" : "white",
              color: mode === m ? "white" : "black",
              cursor: "pointer",
            }}
          >
            {m} Week
          </button>
        ))}
      </div>

      {/* Category Selector */}
      <div style={{ marginBottom: "10px" }}>
        {Object.keys(COLORS).map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            style={{
              padding: "4px 10px",
              marginRight: "6px",
              border: active === cat ? "2px solid black" : "1px solid black",
              backgroundColor: COLORS[cat],
              cursor: "pointer",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ overflowX: "auto", marginBottom: "10px" }}>
        <table style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ width: "60px" }}></th>
              {DAYS.map((day) => (
                <th
                  key={day}
                  style={{ padding: "4px 8px", border: "1px solid black" }}
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HOURS.map((hour) => (
              <tr key={hour}>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "2px",
                    fontSize: "12px",
                  }}
                >
                  {hour}
                </td>
                {DAYS.map((day) => {
                  const key = `${day}-${hour}`;
                  const value = grids[mode][key] || "Free";
                  return (
                    <td
                      key={key}
                      onClick={() => toggleCell(day, hour)}
                      style={{
                        width: "60px",
                        height: "28px",
                        border: "1px solid black",
                        backgroundColor: COLORS[value],
                        cursor: "pointer",
                      }}
                      title={value}
                    />
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          fontSize: "14px",
        }}
      >
        {Object.keys(totals).map((cat) => (
          <div
            key={cat}
            style={{ display: "flex", alignItems: "center", gap: "4px" }}
          >
            <div
              style={{
                width: "16px",
                height: "16px",
                border: "1px solid black",
                backgroundColor: COLORS[cat],
              }}
            ></div>
            <span>
              {cat}: {totals[cat]} hrs
            </span>
          </div>
        ))}
      </div>

      <p style={{ fontSize: "12px", color: "#555", marginTop: "10px" }}>
        Complete both views to compare your real schedule with your ideal one.
      </p>
    </div>
  );
}
