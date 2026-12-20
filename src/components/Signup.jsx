import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import "../assets/css/auth.css";

export const Signup = () => {
  var users = JSON.parse(localStorage.getItem("userObj"));

  if (users == null) {
    users = [];
  }

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const submitHandler = (event) => {
    event.preventDefault();

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password : ", password);
    console.log("Form submitted successfully");

    const userObj = {
      id: Math.floor(Math.random() * 1000),
      name: name,
      email: email,
      password: password,
    };
    users.push(userObj);
    // console.log(users);

    localStorage.setItem("userObj", JSON.stringify(users));
    setIsSignup(true);
  };

  if (isSignup === true) {
    return <Navigate to="/home" replace />;
}

  return (
    <div className="auth-container">
      <div className="card auth-card shadow-lg">
        <div className="card-body p-4 p-md-5">
          <h2 className="text-center fw-bold">Create Account</h2>

          <p className="text-center text-muted mb-4">
            Register your new account
          </p>

          <form onSubmit={submitHandler}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Name
              </label>

              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={name}
                required
                onChange={(event) => {
                  setName(event.target.value);
                }}
              />
            </div>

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
                placeholder="Create a password"
                value={password}
                minLength={8}
                required
                onChange={(event) => {
                  setPassword(event.target.value);
                }}
              />
            </div>

            <button type="submit" className="btn auth-btn w-100">
                Sign Up
            </button>

            <p className="text-center mt-4 mb-0">
              Already have an account?{" "}
              <Link to="/login" className="auth-link">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};
