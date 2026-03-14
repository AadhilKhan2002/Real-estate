import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css"; // optional styling

const Login = () => {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

  e.preventDefault();
  setLoading(true);

  try {

    const res = await axios.post(
      "http://localhost:8000/api/auth/login",
      formData
    );

    alert(res.data.message);

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);

    if (res.data.role === "Admin") {
      navigate("/admindashbord");
    }
    else if (res.data.role === "Agent/Owner") {
      navigate("/agentdashboard");
    }
    else {
      navigate("/");
    }

  } catch (error) {

    alert(error.response?.data?.message || "Login failed");

  } finally {
    setLoading(false);
  }

};

  return (

    <div className="login-container">

      <div className="login-form">

        <h2>Login</h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="login-btn"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p>
          Don't have an account?{" "}
          <span
            style={{color:"blue", cursor:"pointer"}}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>

      </div>

    </div>

  );

};

export default Login;