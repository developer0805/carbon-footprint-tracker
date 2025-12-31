// src/pages/History.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/history.css";

function History() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      navigate("/");
      return;
    }

    const fetchHistory = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/history/${userId}`);
        
        if (!response.ok) {
          throw new Error("Failed to fetch history");
        }

        const result = await response.json();
        setHistory(result.data || []);
        setError("");
      } catch (err) {
        console.error(err);
        setError("Failed to load history. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [navigate]);

  if (loading) return <div className="history-container"><p>Loading history...</p></div>;

  if (error) {
    return (
      <div className="history-container">
        <p style={{ color: "red" }}>{error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className="history-container">
      <h1>📊 Carbon Footprint History</h1>
      {history.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <p>No history available. Start tracking your activities!</p>
          <button
            onClick={() => navigate("/tracking")}
            style={{
              marginTop: "20px",
              padding: "12px 24px",
              background: "#00b894",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Track Activity
          </button>
        </div>
      ) : (
        <table className="history-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Transport</th>
              <th>Electricity (kWh)</th>
              <th>Food</th>
              <th>Water (L)</th>
              <th>Screen Time (min)</th>
              <th>Waste (kg)</th>
              <th>Total (kg CO₂)</th>
            </tr>
          </thead>
          <tbody>
            {history.map((entry) => (
              <tr key={entry.id}>
                <td>{new Date(entry.activityDate).toLocaleDateString()}</td>
                <td>{entry.transport || "-"}</td>
                <td>{entry.electricity ? entry.electricity.toFixed(1) : "-"}</td>
                <td>{entry.foodType || "-"}</td>
                <td>{entry.water ? entry.water.toFixed(1) : "-"}</td>
                <td>{entry.screenTime || "-"}</td>
                <td>{entry.waste ? entry.waste.toFixed(1) : "-"}</td>
                <td><strong>{entry.totalCarbon.toFixed(2)}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default History;