// src/pages/Rewards.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/rewards.css";

const Rewards = () => {
  const navigate = useNavigate();
  const [rewardsData, setRewardsData] = useState({
    totalPoints: 0,
    level: 1,
    streak: 0,
    badges: "Beginner"
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const LEVEL_NAMES = {
    1: "Eco Novice 🌱",
    2: "Eco Explorer 🌿",
    3: "Eco Warrior ⚔️",
    4: "Eco Champion 🏆",
    5: "Eco Master 👑",
    6: "Eco Legend 🌟",
    7: "Eco Hero 💚",
    8: "Eco Savior 🌍",
    9: "Eco Guardian 🛡️",
    10: "Eco God 🌌"
  };

  const BADGE_EMOJIS = {
    "Beginner": "🌱",
    "Bronze": "🥉",
    "Silver": "🥈",
    "Gold": "🥇",
    "Platinum": "💎",
    "Diamond": "💠"
  };

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      navigate("/");
      return;
    }

    fetchRewards(userId);
  }, [navigate]);

  const fetchRewards = async (userId) => {
    setLoading(true);
    setError("");
    
    try {
      const response = await fetch(`http://localhost:8080/api/rewards/${userId}`);
      
      if (!response.ok) {
        throw new Error("Failed to fetch rewards");
      }

      const data = await response.json();
      setRewardsData({
        totalPoints: data.totalPoints || 0,
        level: data.level || 1,
        streak: data.streak || 0,
        badges: data.badges || "Beginner"
      });
    } catch (err) {
      console.error("Error fetching rewards:", err);
      setError("Failed to load rewards. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="rewards-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your rewards...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rewards-container">
        <div className="error-box">
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="retry-btn">
            🔄 Retry
          </button>
        </div>
      </div>
    );
  }

  const { totalPoints, level, streak, badges } = rewardsData;
  const levelName = LEVEL_NAMES[level] || "Eco Novice 🌱";
  const nextLevelPoints = level * 100;
  const progressPercent = Math.min((totalPoints / nextLevelPoints) * 100, 100);
  const badgeEmoji = BADGE_EMOJIS[badges] || "🌱";

  return (
    <div className="rewards-container">
      <div className="rewards-header">
        <h1>🏆 Your Carbon Rewards</h1>
        <p className="subtitle">Keep tracking to earn more points and unlock achievements!</p>
      </div>
      
      {/* Main Stats Grid */}
      <div className="rewards-stats">
        <div className="stat-card points-card">
          <div className="stat-icon">💚</div>
          <div className="stat-content">
            <h3>Total Points</h3>
            <p className="stat-value">{totalPoints}</p>
            <span className="stat-label">Green Points</span>
          </div>
        </div>
        
        <div className="stat-card level-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Current Level</h3>
            <p className="stat-value">{level}</p>
            <span className="stat-label">{levelName}</span>
          </div>
        </div>
        
        <div className="stat-card streak-card">
          <div className="stat-icon">🔥</div>
          <div className="stat-content">
            <h3>Day Streak</h3>
            <p className="stat-value">{streak}</p>
            <span className="stat-label">{streak > 0 ? "Keep it up!" : "Start today!"}</span>
          </div>
        </div>
        
        <div className="stat-card badge-card">
          <div className="stat-icon">{badgeEmoji}</div>
          <div className="stat-content">
            <h3>Current Badge</h3>
            <p className="stat-value">{badges}</p>
            <span className="stat-label">Achievement</span>
          </div>
        </div>
      </div>

      {/* Progress Section */}
      <div className="progress-section">
        <div className="progress-header">
          <h2>Progress to Level {level + 1}</h2>
          <span className="progress-text">{totalPoints} / {nextLevelPoints} points</span>
        </div>
        <div className="progress-bar-container">
          <div
            className="progress-bar-fill"
            style={{ width: `${progressPercent}%` }}
          >
            <span className="progress-percentage">{Math.round(progressPercent)}%</span>
          </div>
        </div>
        <p className="progress-info">
          {nextLevelPoints - totalPoints > 0 
            ? `${nextLevelPoints - totalPoints} more points to reach ${LEVEL_NAMES[level + 1] || "Next Level"}`
            : "🎉 Ready to level up!"}
        </p>
      </div>

      {/* Achievement Milestones */}
      <div className="milestones-section">
        <h2>🎯 Achievement Milestones</h2>
        <div className="milestones-grid">
          <div className={`milestone ${level >= 2 ? "achieved" : "locked"}`}>
            <div className="milestone-icon">🥉</div>
            <h4>Bronze Badge</h4>
            <p>Reach Level 2</p>
          </div>
          <div className={`milestone ${level >= 5 ? "achieved" : "locked"}`}>
            <div className="milestone-icon">🥈</div>
            <h4>Silver Badge</h4>
            <p>Reach Level 5</p>
          </div>
          <div className={`milestone ${level >= 10 ? "achieved" : "locked"}`}>
            <div className="milestone-icon">🥇</div>
            <h4>Gold Badge</h4>
            <p>Reach Level 10</p>
          </div>
          <div className={`milestone ${streak >= 7 ? "achieved" : "locked"}`}>
            <div className="milestone-icon">🔥</div>
            <h4>Week Warrior</h4>
            <p>7 Day Streak</p>
          </div>
        </div>
      </div>

      {/* How to Earn Points */}
      <div className="earn-points-section">
        <h2>💡 How to Earn Points</h2>
        <div className="points-list">
          <div className="point-item">
            <span className="point-icon">✅</span>
            <div className="point-info">
              <h4>Log Daily Activity</h4>
              <p>+10 points per entry</p>
            </div>
          </div>
          <div className="point-item">
            <span className="point-icon">🌱</span>
            <div className="point-info">
              <h4>Reduce Carbon Footprint</h4>
              <p>Bonus points for eco-friendly choices</p>
            </div>
          </div>
          <div className="point-item">
            <span className="point-icon">🔥</span>
            <div className="point-info">
              <h4>Maintain Streak</h4>
              <p>Daily bonus for consistency</p>
            </div>
          </div>
          <div className="point-item">
            <span className="point-icon">🎯</span>
            <div className="point-info">
              <h4>Complete Challenges</h4>
              <p>Special rewards for achievements</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="rewards-actions">
        <Link to="/tracking" className="action-btn primary-btn">
          🚀 Track Activity & Earn Points
        </Link>
        <Link to="/dashboard" className="action-btn secondary-btn">
          📊 View Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Rewards;