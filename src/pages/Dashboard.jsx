// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import Card from "../components/Card";
import "../styles/dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState({
    todayCarbon: 0,
    weeklyCarbon: 0,
    weeklyData: [],
    greenTip: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      navigate("/");
      return;
    }

    const fetchDashboard = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/dashboard/${userId}`);
        
        if (!response.ok) {
          throw new Error("Failed to fetch dashboard data");
        }

        const data = await response.json();

        // Map backend weekly data with correct day names
        const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
        const weeklyData = data.weeklyData?.map((item) => ({
          day: dayNames[item.day - 1] || `Day ${item.day}`, // item.day is 1-7 (Mon-Sun)
          carbon: parseFloat(item.carbon) || 0,
        })) || [];

        setDashboardData({
          todayCarbon: parseFloat(data.todayCarbon).toFixed(1),
          weeklyCarbon: parseFloat(data.weeklyCarbon).toFixed(1),
          weeklyData,
          greenTip: data.greenTip || "Start tracking your activities to see personalized tips!",
        });
        setError("");
      } catch (err) {
        console.error(err);
        setError("Failed to load dashboard. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [navigate]);

  if (loading) {
    return (
      <div className="dashboard-container">
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <p style={{ color: "red" }}>{error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Hero Banner */}
      <div className="hero-banner">
        <img
          src="src/assets/images/jaimy-de-hon-QjmYgx1K6T4-unsplash.jpg"
          alt="Carbon Footprint Banner"
          className="hero-img"
        />
        <div className="hero-text">
          <h1>Carbon Footprint Dashboard</h1>
          <p>Track. Analyze. Reduce. Make every day a greener step forward.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-cards">
        <Card title="Today's Consumption" value={`${dashboardData.todayCarbon} kg CO₂`} />
        <Card title="Weekly Consumption" value={`${dashboardData.weeklyCarbon} kg CO₂`} />
      </div>

      {/* Chart Section */}
      <div className="chart-wrapper">
        <h2>Weekly Carbon Usage</h2>
        {dashboardData.weeklyData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dashboardData.weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis label={{ value: "kg CO₂", angle: -90, position: "insideLeft" }} />
              <Tooltip />
              <Bar dataKey="carbon" fill="#00b894" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p>No data available. Start tracking your activities!</p>
        )}
      </div>

      {/* Green Tip */}
      <div className="green-tip">
        <h2>💡 Green Tip</h2>
        <p>{dashboardData.greenTip}</p>
      </div>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link to="/tracking">Add Activity</Link>
        <Link to="/history">View History</Link>
        <Link to="/rewards">View Rewards</Link>
      </div>
    </div>
  );
}

export default Dashboard;