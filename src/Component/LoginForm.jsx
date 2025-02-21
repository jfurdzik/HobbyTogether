import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

const LoginForm = ({ setLoggedIn }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submitHandler = async (event) => {
    event.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${process.env.REACT_APP_API_PATH}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("Incorrect password.");
        } else {
          throw new Error("Login failed.");
        }
      }
      
      // Check if response has content before parsing JSON
      const text = await response.text();
      const result = text ? JSON.parse(text) : {}; 

      if (!result.token || !result.userID) {
        throw new Error("Invalid server response.");
      }

      sessionStorage.setItem("token", result.token);
      sessionStorage.setItem("user", result.userID);
      setLoggedIn(true);
      navigate("/");
      window.location.reload();
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h1>Login</h1>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={submitHandler}>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Log In"}</button>
      </form>
      <p>Forgot password? <Link to="/forgotPassword">Click here</Link></p>
      <p>New to ALT-F4? <Link to="/register">Sign Up</Link></p>
    </div>
  );
};

export default LoginForm;
