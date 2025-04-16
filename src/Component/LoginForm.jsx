import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";
import guidestyles from "./styleguide.module.css";
import HomeLeftContent from "./HomeLeftContent";
import styles from "./register.module.css"; //so that we can style the headers the same
import loginstyles from "./login.module.css";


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
          throw new Error("Incorrect email or password.");
        } else {
          throw new Error("Incorrect email or password.");
        }
      }
      
      const text = await response.text();
      const result = text ? JSON.parse(text) : {}; 
  
      if (!result.token || !result.userID) {
        throw new Error("Invalid server response.");
      }
  
      sessionStorage.setItem("token", result.token);
      sessionStorage.setItem("user", result.userID);
      setLoggedIn(true);
      
      const redirectPath = sessionStorage.getItem("loginRedirect");
      
      if (redirectPath) {
        sessionStorage.removeItem("loginRedirect");
        navigate(redirectPath);
      } else {
        navigate("/community");
      }
      
      window.location.reload();
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const signUpStyle = {
    display: "flex",
    justifyContent: "center",
  };

  return (
    <div className={loginstyles.loginContainer}>
      <HomeLeftContent/>
      <div className={loginstyles.loginWrapper}>
      
        <div className={loginstyles.loginSection}>
          <h1 className={styles.registerHeading}>Sign In</h1>
          {error && <p className={loginstyles.errorMessage}>{error}</p>}
          <form className={loginstyles.loginForm} onSubmit={submitHandler}>
            <div className="input-container">
              <label className="input-label">Email or Username</label>
              <input
                className={loginstyles.loginInput}
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                required
              />
            </div>
            <div className="input-container">
              <label className="input-label">Password</label> <br/>
              <input
                className={loginstyles.loginInput}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
              />
            </div>
            <p className={loginstyles.forgotPassword}>
              <Link to="/reset_password">Forgot Password?</Link>
            </p>
            <button className={loginstyles.loginButton} type="submit" disabled={loading}>{loading ? "Logging in..." : "Log In"}</button>
          </form>

          <br/>
          {/* <div className={loginstyles.signupSection} style={signUpStyle}> */}
          <h1 className={loginstyles.newUserTitle}>New to Hobby Together?</h1>
          <Link to="/register" className={loginstyles.signupButton} style={{textDecoration: 'none'}}>Create account</Link>
          {/* </div> */}
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
