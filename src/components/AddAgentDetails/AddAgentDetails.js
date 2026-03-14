import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AddAgentDetails.css";

const AddAgentDetails = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    Name: "",
    PhoneNumber: "",
    Count: "",
    CityName: "",
    Address: "",
    Datetime: "",
    coverImage: null
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {

    const { name, value, files } = e.target;

    if (name === "coverImage") {
      setFormData({ ...formData, coverImage: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !formData.Name ||
      !formData.PhoneNumber ||
      !formData.Count ||
      !formData.CityName ||
      !formData.Address ||
      !formData.Datetime ||
      !formData.coverImage
    ) {
      setError("All fields are required");
      return;
    }

    const data = new FormData();

    data.append("Name", formData.Name);
    data.append("PhoneNumber", formData.PhoneNumber);
    data.append("Count", formData.Count);
    data.append("CityName", formData.CityName);
    data.append("Address", formData.Address);
    data.append("Datetime", formData.Datetime);
    data.append("coverImage", formData.coverImage);

    try {

      await axios.post("http://localhost:8000/api/agents", data);

      navigate("/");

    } catch (err) {

      setError("Something went wrong");

    }

  };

  return (

    <div className="recipe-container">

      <div className="recipe-card">

        <h2 className="form-title">Add Agent Details</h2>

        {error && <p className="error">{error}</p>}

        <form className="agent-form" onSubmit={handleSubmit}>

          <input
            className="form-input"
            type="text"
            name="Name"
            placeholder="Agent Name"
            onChange={handleChange}
          />

          <input
            className="form-input"
            type="number"
            name="PhoneNumber"
            placeholder="Phone Number"
            onChange={handleChange}
          />

          <input
            className="form-input"
            type="text"
            name="Count"
            placeholder="Count"
            onChange={handleChange}
          />

          <input
            className="form-input"
            type="text"
            name="CityName"
            placeholder="City Name"
            onChange={handleChange}
          />

          <textarea
            className="form-textarea"
            name="Address"
            placeholder="Address"
            onChange={handleChange}
          />

          <input
            className="form-input"
            type="date"
            name="Datetime"
            onChange={handleChange}
          />

          <input
            className="form-file"
            type="file"
            name="coverImage"
            accept="image/*"
            onChange={handleChange}
          />

          <button className="submit-btn" type="submit">
            POST
          </button>

        </form>

      </div>

    </div>
  );

};

export default AddAgentDetails;