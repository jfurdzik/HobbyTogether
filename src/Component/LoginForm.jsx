import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";
import guidestyles from "./styleguide.module.css";
import HomeLeftContent from "./HomeLeftContent";
import styles from "./register.module.css";
import loginstyles from "./login.module.css";

const LoginForm = ({ setLoggedIn }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loginAttempts, setLoginAttempts] = useState(
    parseInt(localStorage.getItem("loginAttempts") || "0", 10)
  );
  const [isLockedOut, setIsLockedOut] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const MAX_ATTEMPTS = 7;

  // Recalculate lockout on load
  useEffect(() => {
    if (loginAttempts >= MAX_ATTEMPTS) {
      setIsLockedOut(true);
    }
  }, [loginAttempts]);

  const submitHandler = async (event) => {
    event.preventDefault();

    if (loginAttempts >= MAX_ATTEMPTS) {
      setIsLockedOut(true);
      window.alert(
        "You’ve reached the maximum number of login attempts.\n\nPlease create an account or reset your password."
      );
      return;
    }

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
        const newAttempts = loginAttempts + 1;
        localStorage.setItem("loginAttempts", newAttempts.toString());
        setLoginAttempts(newAttempts);
        if (newAttempts >= MAX_ATTEMPTS) {
          setIsLockedOut(true);
          window.alert(
            "You’ve reached the maximum number of login attempts.\n\nPlease create an account or reset your password."
          );
        }
        throw new Error("Incorrect email or password.");
      }

      const text = await response.text();
      const result = text ? JSON.parse(text) : {};

      if (!result.token || !result.userID) {
        const newAttempts = loginAttempts + 1;
        localStorage.setItem("loginAttempts", newAttempts.toString());
        setLoginAttempts(newAttempts);
        if (newAttempts >= MAX_ATTEMPTS) {
          setIsLockedOut(true);
          window.alert(
            "You’ve reached the maximum number of login attempts.\n\nPlease create an account or reset your password."
          );
        }
        throw new Error("Invalid server response.");
      }

      // On success
      localStorage.removeItem("loginAttempts");
      setLoginAttempts(0);
      setIsLockedOut(false);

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

  return (
    <div className={loginstyles.loginContainer}>
      <HomeLeftContent />
      <div className={loginstyles.loginWrapper}>
        <div className={loginstyles.loginSection}>
          <h1 className={styles.registerHeading}>Sign In</h1>

          {error && (
            <>
              <p className={loginstyles.errorMessage}>{error}</p>
              {loginAttempts > 0 && !isLockedOut && (
                <p className={loginstyles.errorMessage}>
                  Failed attempts: <strong>{loginAttempts}</strong>
                </p>
              )}
            </>
          )}

          <form className={loginstyles.loginForm} onSubmit={submitHandler}>
            <div className={loginstyles.inputContainer}>
              <label className={loginstyles.inputLabel} htmlFor="email">Email</label>
              <input
                id="email"
                className={`${loginstyles.loginInput} ${isLockedOut ? loginstyles.lockedOutInput : ""}`}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                required
                disabled={isLockedOut}
              />
            </div>

            <div className={loginstyles.inputContainer}>
              <label className={loginstyles.inputLabel} htmlFor="password">Password</label>
              <input
                id="password"
                className={`${loginstyles.loginInput} ${isLockedOut ? loginstyles.lockedOutInput : ""}`}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                disabled={isLockedOut}
              />
            </div>

            <p className={loginstyles.forgotPassword}>
              <Link to="/reset_password">Forgot Password?</Link>
            </p>

            <button
              className={loginstyles.loginButton}
              type="submit"
              disabled={loading || isLockedOut}
            >
              {loading ? "Logging in..." : "Log In"}
            </button>
          </form>

          {isLockedOut && (
            <p className={loginstyles.lockoutMessage}>
              🚫 Login locked after {MAX_ATTEMPTS} failed attempts.<br />
              Please reset your password or try again later.
            </p>
          )}

          <br />
          <h1 className={loginstyles.newUserTitle}>New to Hobby Together?</h1>
          <Link
            to="/register"
            className={loginstyles.signupButton}
            style={{ textDecoration: "none" }}
          >
            Create account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
