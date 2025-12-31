// src/components/Card.jsx
import React from "react";
import "../styles/card.css";

function Card({ title, value }) {
  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-value">{value}</p>
    </div>
  );
}

export default Card;