import React, { useState, useEffect } from "react";
import "./Home.css";
import axios from "axios";

const Home = () => {

  const [agents, setAgents] = useState([]);

  useEffect(() => {

    const getAgents = async () => {

      try {

        const res = await axios.get("http://localhost:8000/api/agents");

        setAgents(res.data);

      } catch (err) {

        console.log(err);

      }

    };

    getAgents();

  }, []);

  return (

    <div>

      {/* HERO SECTION */}

      <div className="hero">

        <div className="hero-text">

          <h1>Find Your Dream Property</h1>

          <p>
            Welcome to our Real Estate platform where finding your dream property
            becomes simple and convenient. We connect buyers, sellers, and trusted
            agents to help you discover the best homes, apartments, and investment
            opportunities. Our experienced agents are dedicated to providing
            reliable guidance and personalized service to make your property
            journey smooth and successful.
          </p>

        </div>

        <div className="hero-image">

          <img src="Home.jpg" alt="Real Estate Home" />

        </div>

      </div>


      {/* AGENTS SECTION */}

      <div className="home-container">

        <h1 className="home-title">Agents List</h1>

        <div className="agent-grid">

          {agents.map((agent) => (

            <div key={agent._id} className="agent-card">

              <img
                src={`http://localhost:8000${agent.coverImage}`}
                alt={agent.Name}
                className="agent-image"
              />

              <div className="agent-info">

                <h3 className="agent-name">{agent.Name}</h3>

                <p className="agent-text">📞 {agent.PhoneNumber}</p>

                <p className="agent-text">🏙 {agent.CityName}</p>

                <p className="agent-text">📍 {agent.Address}</p>

                <p className="agent-text">
                  📅 {new Date(agent.Datetime).toLocaleDateString()}
                </p>
                <div>
                  <button>View</button>
                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

};

export default Home;