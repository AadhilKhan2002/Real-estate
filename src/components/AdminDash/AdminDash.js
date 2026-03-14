import React from "react";
import "./AdminDash.css";

const AdminDash = () => {

  return (

    <div className="dashboard">

      {/* Sidebar */}

      <div className="sidebar">

        <h2 className="logo">DreamHomes</h2>

        <ul>
          <li>Dashboard</li>
          <li>Properties</li>
          <li>Agents</li>
          <li>Customers</li>
          <li>Bookings</li>
          <li>Settings</li>
        </ul>

      </div>

      {/* Main Content */}

      <div className="main-content">

        <h1>Admin Dashboard</h1>

        {/* Stats Cards */}

        <div className="stats">

          <div className="card">
            <h3>120</h3>
            <p>Total Properties</p>
          </div>

          <div className="card">
            <h3>45</h3>
            <p>Active Listings</p>
          </div>

          <div className="card">
            <h3>30</h3>
            <p>Agents</p>
          </div>

          <div className="card">
            <h3>80</h3>
            <p>Customers</p>
          </div>

        </div>

        {/* Recent Properties */}

        <div className="table-section">

          <h2>Recent Properties</h2>

          <table>

            <thead>
              <tr>
                <th>Property</th>
                <th>Location</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>Luxury Villa</td>
                <td>Hyderabad</td>
                <td>$450,000</td>
                <td>Available</td>
              </tr>

              <tr>
                <td>Modern Apartment</td>
                <td>Mumbai</td>
                <td>$220,000</td>
                <td>Sold</td>
              </tr>

              <tr>
                <td>Beach House</td>
                <td>Goa</td>
                <td>$500,000</td>
                <td>Available</td>
              </tr>

              <tr>
                <td>City Flat</td>
                <td>Bangalore</td>
                <td>$180,000</td>
                <td>Booked</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

};

export default AdminDash;