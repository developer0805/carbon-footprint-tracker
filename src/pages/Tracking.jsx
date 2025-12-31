// src/pages/Tracking.jsx
import React, { useState } from "react";
import "../styles/tracking.css";

function Tracking() {
  const [selectedActivities, setSelectedActivities] = useState({
    transport: false,
    electricity: false,
    food: false,
    water: false,
    screenTime: false,
    waste: false,
  });

  const [formData, setFormData] = useState({
    transport: "",
    electricity: "",
    food: "vegetarian",
    water: "",
    screenTime: "",
    waste: "",
  });

  const [result, setResult] = useState(null);
  const [suggestion, setSuggestion] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleActivityToggle = (e) => {
    const { name, checked } = e.target;
    setSelectedActivities({ ...selectedActivities, [name]: checked });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const generateGreenTips = (data) => {
    let tips = [];
    
    const t = parseFloat(formData.transport) || 0;
    const eUse = parseFloat(formData.electricity) || 0;
    const water = parseFloat(formData.water) || 0;
    const screen = parseFloat(formData.screenTime) || 0;
    const waste = parseFloat(formData.waste) || 0;

    if (selectedActivities.transport && t > 20) {
      tips.push("Consider public transport or carpooling.");
    }
    if (selectedActivities.electricity && eUse > 15) {
      tips.push("Use energy-efficient appliances.");
    }
    if (selectedActivities.food && formData.food === "meat") {
      tips.push("Try adding more plant-based meals.");
    }
    if (selectedActivities.water && water > 150) {
      tips.push("Fix leaks and reduce water usage.");
    }
    if (selectedActivities.screenTime && screen > 360) {
      tips.push("Reduce unnecessary screen time.");
    }
    if (selectedActivities.waste && waste > 2) {
      tips.push("Recycle and reduce waste.");
    }

    return tips.length > 0 ? tips.join(" ") : "Great job! You're living sustainably.";
  };

  const calculateCarbon = async (e) => {
    e.preventDefault();
    
    setLoading(true);
    setMessage("");
    setResult(null);
    setSuggestion("");

    try {
      const userId = localStorage.getItem("userId");
      if (!userId) throw new Error("Please login first");

      const t = parseFloat(formData.transport) || 0;
      const eUse = parseFloat(formData.electricity) || 0;
      const water = parseFloat(formData.water) || 0;
      const screen = parseFloat(formData.screenTime) || 0;
      const waste = parseFloat(formData.waste) || 0;

      const payload = {
        userId: parseInt(userId),
        activityDate: new Date().toISOString().split("T")[0],
        transport: selectedActivities.transport ? "car" : null,
        electricity: selectedActivities.electricity ? eUse : 0.0,
        foodType: selectedActivities.food ? formData.food : null,
        water: selectedActivities.water ? water : 0.0,
        screenTime: selectedActivities.screenTime ? parseInt(screen) : 0,
        waste: selectedActivities.waste ? waste : 0.0,
      };

      const response = await fetch("http://localhost:8080/api/activity/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to save activity");
      }

      const data = await response.json();
      
      // Set carbon result from backend
      if (data.totalCarbon !== undefined && data.totalCarbon !== null) {
        setResult(data.totalCarbon.toFixed(2));
      }
      
      // Generate green tips based on user input
      const tips = generateGreenTips(data);
      setSuggestion(tips);
      
      setMessage(data.message || "✅ Activity saved successfully!");
      
    } catch (error) {
      console.error("Error saving activity:", error);
      setMessage("❌ " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tracking-container">
      <h1>Track Your Daily Carbon Activities</h1>

      <div className="activity-selection">
        <p>Select activities to track:</p>
        {Object.keys(selectedActivities).map((key) => (
          <label key={key}>
            <input
              type="checkbox"
              name={key}
              checked={selectedActivities[key]}
              onChange={handleActivityToggle}
            />
            {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, " $1")}
          </label>
        ))}
      </div>

      <form className="tracking-form" onSubmit={calculateCarbon}>
        {selectedActivities.transport && (
          <label>
            🚗 Transportation Distance (km):
            <input
              type="number"
              name="transport"
              value={formData.transport}
              onChange={handleInputChange}
              step="0.1"
              min="0"
              required
            />
          </label>
        )}
        {selectedActivities.electricity && (
          <label>
            ⚡ Electricity Usage (kWh):
            <input
              type="number"
              name="electricity"
              value={formData.electricity}
              onChange={handleInputChange}
              step="0.1"
              min="0"
              required
            />
          </label>
        )}
        {selectedActivities.food && (
          <label>
            🥗 Food Type:
            <select name="food" value={formData.food} onChange={handleInputChange}>
              <option value="vegan">Vegan</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="meat">Meat</option>
            </select>
          </label>
        )}
        {selectedActivities.water && (
          <label>
            🚿 Water Usage (liters):
            <input
              type="number"
              name="water"
              value={formData.water}
              onChange={handleInputChange}
              step="0.1"
              min="0"
              required
            />
          </label>
        )}
        {selectedActivities.screenTime && (
          <label>
            📱 Screen Time (minutes/day):
            <input
              type="number"
              name="screenTime"
              value={formData.screenTime}
              onChange={handleInputChange}
              step="1"
              min="0"
              required
            />
          </label>
        )}
        {selectedActivities.waste && (
          <label>
            🗑️ Waste Generated (kg):
            <input
              type="number"
              name="waste"
              value={formData.waste}
              onChange={handleInputChange}
              step="0.1"
              min="0"
              required
            />
          </label>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Calculate & Save Carbon Footprint"}
        </button>
      </form>

      {result && (
        <div className="result-section">
          <h2>Your Estimated Carbon Footprint:</h2>
          <p className="carbon-value">{result} kg CO₂</p>
          <h3>Green Tips:</h3>
          <p className="green-tip">{suggestion}</p>
        </div>
      )}

      {message && (
        <p
          className="backend-message"
          style={{ color: message.startsWith("❌") ? "red" : "green" }}
        >
          {message}
        </p>
      )}
    </div>
  );
}

export default Tracking;