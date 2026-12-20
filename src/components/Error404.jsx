import React from "react";
import { Link } from "react-router-dom";
import "../assets/css/error404.css";

export const Error404 = () => {
  return (
    <div className="error-container">

      <div className="error-content">

        <h1 className="error-code">404</h1>

        <h2 className="error-title">Page Not Found</h2>

        <p className="error-description">
          Oops! The page you are looking for does not exist
          or has been moved.
        </p>

        <Link to="/login" className="btn btn-primary px-4 py-2">
          Back to Home
        </Link>

      </div>

    </div>
  );
};