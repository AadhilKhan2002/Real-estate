import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <h1 className="about-title">About Us</h1>

      <p className="about-text">
        Welcome to <strong>Dream Homes Realty</strong>, your trusted partner in
        finding the perfect property. We help families, investors, and
        businesses discover the best real estate opportunities with
        transparency and professionalism.
      </p>

      <h2>Our Mission</h2>
      <p className="about-text">
        Our mission is to simplify property buying, selling, and renting by
        providing reliable listings and expert guidance to every customer.
      </p>

      <h2>Our Vision</h2>
      <p className="about-text">
        To become a leading real estate platform known for trust, innovation,
        and excellent customer service.
      </p>

      <h2>What We Offer</h2>
      <ul className="about-list">
        <li>Residential Property Sales</li>
        <li>Commercial Property Listings</li>
        <li>Property Rentals</li>
        <li>Real Estate Investment Guidance</li>
        <li>Verified Property Listings</li>
      </ul>

      <h2>Why Choose Us?</h2>
      <ul className="about-list">
        <li>Trusted property listings</li>
        <li>Experienced real estate agents</li>
        <li>Customer-focused service</li>
        <li>Transparent property transactions</li>
      </ul>
    </div>
  );
};

export default About;