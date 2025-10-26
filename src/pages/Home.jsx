import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      className="bg-light d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage:
          "url(https://plus.unsplash.com/premium_photo-1661883237884-263e8de8869b?ixlib=rb-4.1.0&auto=format&fit=crop&w=2000&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="d-flex flex-wrap justify-content-center gap-4">
        <div className="card shadow-lg p-3" style={{ width: "22rem", borderRadius: "20px" }}>
          <div className="card-body text-center">
            <h4 className="card-title mb-3">User Panel</h4>
            <p className="card-text text-muted">
              View all food items available in the restaurant.
            </p>
            <Link to="/user" className="btn btn-success px-4 py-2">
              Go to User
            </Link>
          </div>
        </div>

        <div className="card shadow-lg p-3" style={{ width: "22rem", borderRadius: "20px" }}>
          <div className="card-body text-center">
            <h4 className="card-title mb-3">Admin Panel</h4>
            <p className="card-text text-muted">
              Add and manage food items in the system.
            </p>
            <Link to="/adminlogin" className="btn btn-primary px-4 py-2">
              Go to Admin
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
