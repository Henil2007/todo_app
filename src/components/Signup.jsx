import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import bcrypt from "bcryptjs";
import "../assets/css/auth.css";

export const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    const users = JSON.parse(
      localStorage.getItem("userObj")
    ) || [];

    // Check whether user already exists
    const existingUser = users.find(
      (user) => user.email === email
    );

    if (existingUser) {
      alert("User already exists!");
      return;
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = {
      id: Date.now(),
      name: name,
      email: email,
      password: hashedPassword
    };

    // Add user to existing users
    users.push(newUser);

    // Store all registered users
    localStorage.setItem(
      "userObj",
      JSON.stringify(users)
    );

    // Store currently logged-in user without password
    const currentUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email
    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(currentUser)
    );

    alert("Signup successful!");

    // Redirect to home page
    setIsSignup(true);
  };

  if (isSignup === true) {
    return <Navigate to="/home" replace />;
  }

  return (
    <div className="auth-container">
      <div className="card auth-card shadow-lg">
        <div className="card-body p-4 p-md-5">

          <h2 className="text-center fw-bold">
            Create Account
          </h2>

          <p className="text-center text-muted mb-4">
            Register your new account
          </p>

          <form onSubmit={handleSignup}>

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

            <button
              type="submit"
              className="btn auth-btn w-100"
            >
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