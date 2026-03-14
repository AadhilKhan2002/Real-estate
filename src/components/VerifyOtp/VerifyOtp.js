import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "./VerifyOtp.css";

const VerifyOtp = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const [otp, setOtp] = useState("");

  const verifyOtp = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:8000/api/auth/verify-otp",
        {
          email,
          otp
        }
      );

      alert(res.data.message);

      navigate("/login");

    } catch (error) {
      alert(error.response?.data?.message || "Invalid OTP");
    }
  };

  const resendOtp = async () => {

    try {

      const res = await axios.post(
        "http://localhost:8000/api/auth/resend-otp",
        { email }
      );

      alert(res.data.message);

    } catch (error) {
      alert("Error resending OTP");
    }
  };

  return (

    <div className="otp-container">

      <div className="otp-card">

        <h1 className="brand">DreamHomes</h1>

        <h2>Verify Your Email</h2>

        <p className="sub-text">
          Enter the OTP sent to your email
        </p>

        <form onSubmit={verifyOtp}>

          <input
            type="number"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="otp-input"
          />

          <button type="submit" className="verify-btn">
            Verify OTP
          </button>

        </form>

        <button className="resend-btn" onClick={resendOtp}>
          Resend OTP
        </button>

      </div>

    </div>

  );

};

export default VerifyOtp;