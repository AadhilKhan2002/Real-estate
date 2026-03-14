import React from "react";
import { useNavigate } from "react-router-dom";
import "./AgentDashbord.css";

const AgentDashboard = () => {

  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1>Welcome to Real Estate Dashboard</h1>

        <p className="dashboard-description">
          Manage your real estate agents easily from this dashboard. 
          You can add new agents, track their activities, and maintain 
          your property management system efficiently.
        </p>

        <button 
          className="add-agent-btn"
          onClick={() => navigate("/addagent")}
        >
          ADD
        </button>
      </div>
    </div>
  );
};

export default AgentDashboard;