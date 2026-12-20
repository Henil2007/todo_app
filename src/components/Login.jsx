import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import "../assets/css/auth.css";

export const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(false);
  const [isNotFound, setIsNotFound] = useState(false);
  const [error, setError] = useState("");

  const loginHandler = (event) => {
    event.preventDefault();

    // Retrieve all registered users
    var users = JSON.parse(localStorage.getItem("userObj")) || [];

    // Find user by email
    const user = users.find((user) => user.email === email);

    if (user == undefined) {
      alert("User not found! Please create an account.");
      setIsNotFound(true);
    }
    else if (user.password !== password) {
      setError("Incorrect password!");
    }
    else {
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          id: user.id,
          name: user.name,
          email: user.email
        })
      );

      setIsLogin(true);
    }
  };

  if (isLogin === true) {
    return <Navigate to="/home" replace />;
  }

  if (isNotFound === true) {
    return <Navigate to="/signup" replace />;
  }

  return (
    <div className="auth-container">
      <div className="card auth-card shadow-lg">
        <div className="card-body p-4 p-md-5">

          <h2 className="text-center fw-bold">
            Welcome Back
          </h2>

          <p className="text-center text-muted mb-4">
            Login to your account
          </p>

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          <form onSubmit={loginHandler}>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>

              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={email}
                required
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                }}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>

              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                placeholder="Enter your password"
                value={password}
                required
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
              />
            </div>
            <button
              type="submit"
              className="btn auth-btn w-100"
            >
              Login
            </button>

            <p className="text-center mt-4 mb-0">
              Don't have an account?{" "}
              <Link to="/signup" className="auth-link">
                Sign Up
              </Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
};