import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from "../pages/password_reset/EmailVerification.module.css";
import lock from "../pages/password_reset/assets/lock.svg";
import mailIcon from "../pages/password_reset/assets/mail-1.png";
import more from "../pages/password_reset/assets/more.svg";
import star from "../pages/password_reset/assets/star.svg";
import guidestyles from "./styleguide.module.css";


export const PasswordReset = () => {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [step, setStep] = useState('email');
  const [token, setToken] = useState('');
  const navigate = useNavigate();

  const validateEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,6}$/;

    if (!emailRegex.test(email)) {
      setError('Email format is not correct.');
      return false;
    }

    const domainPart = email.split('@')[1];
    if (domainPart.startsWith('-') || domainPart.endsWith('-') || domainPart.startsWith(' ')) {
      setError('Domain label cannot start or end with a hyphen.');
      return false;
    }

    const tld = domainPart.split('.').pop();
    if (tld.length < 2 || tld.length > 6) {
      setError('Top-level domain (TLD) must be between 2 and 6 characters.');
      return false;
    }

    const localPart = email.split('@')[0];
    if (localPart.length < 1) {
      setError('Local part of the email must have at least one character.');
      return false;
    }

    setError('');
    return true;
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (validateEmail()) {
      console.log("API URL:", process.env.REACT_APP_API_PATH);
      console.log("Sending reset request for email:", email);
      
      // Send request to API for password reset token
      // This will trigger the API to send an email with the token to the user
      fetch(process.env.REACT_APP_API_PATH + "/auth/request-reset", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
        }),
      })
      .then(async (res) => {
        console.log("API Response Status:", res.status);
        
        if (res.ok) {
          console.log("Reset request successful, email should be sent by API");
          setStep('reset');
          setError('');
        } else {
          let errorText = 'Failed to send reset email. Please try again.';
          try {
            const errorData = await res.json();
            console.error("API error:", errorData);
            errorText = `Error: ${errorData.message || errorText}`;
          } catch (e) {
            console.error("Couldn't parse error response");
          }
          setError(errorText);
        }
      })
      .catch((error) => {
        console.error("Network error:", error);
        setError('Network error. Please try again later.');
      });
    }
  };



  const validatePassword = () => {
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long.');
      return false;
    }

    if (!/[A-Z]/.test(newPassword)) {
      setError('Password must contain at least one uppercase letter.');
      return false;
    }

    if (!/[a-z]/.test(newPassword)) {
      setError('Password must contain at least one lowercase letter.');
      return false;
    }

    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(newPassword)) {
      setError('Password must contain at least one special character.');
      return false;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return false;
    }

    setError('');
    return true;
  };

  const handlePasswordReset = (e) => {
    e.preventDefault();
    if (validatePassword()) {
      fetch(process.env.REACT_APP_API_PATH + "/auth/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          password: newPassword,
        }),
      }).then((res) => {
        if (res.ok) {
          alert('Password reset successful!');
          navigate('/'); 
        } else {
          setError('Failed to reset password. Token may be invalid or expired.');
        }
      }).catch(() => {
        setError('Network error. Please try again later.');
      });
    }
  };

  return (
    <div className={styles.emailVerification}>
      <div className={styles.container}>
        <header className={styles.browserBar}>
          <div className={styles.addressBar}>
            <img className={styles.lock} alt="Lock Icon" src={lock} />
            <img className={styles.star} alt="Star Icon" src={star} />
          </div>
          <img className={styles.more} alt="More Options" src={more} />
        </header>

        <main className={styles.content}>
          {step === 'email' ? (
            <>
              <h1 className={styles.title}>Enter your email</h1>
              <div className={styles.inputContainer}>
                <img className={styles.mailIcon} alt="Mail Icon" src={mailIcon} />
                <input
                  type="email"
                  placeholder="email"
                  className={styles.emailInput}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <button className={styles.nextButton} onClick={handleEmailSubmit}>
                Next
              </button>
            </>
          ) : (
            <>
              <h1 className={styles.title}>Reset Password</h1>
              <p className={styles.tokenInstruction}>If an account is associated with this email, you will receive a password reset token shortly. Please check your inbox</p>
              
              <div className={styles.inputContainer}>
                <input
                  type="text"
                  placeholder="Token from email"
                  className={styles.emailInput}
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                />
              </div>
              
              <div className={styles.inputContainer}>
                <input
                  type="password"
                  placeholder="New password"
                  className={styles.emailInput}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
              
              <div className={styles.inputContainer}>
                <input
                  type="password"
                  placeholder="Confirm password"
                  className={styles.emailInput}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              
              <button className={styles.nextButton} onClick={handlePasswordReset}>
                Reset Password
              </button>
            </>
          )}
          {error && <p className={styles.errorMessage}>{error}</p>}
        </main>
      </div>
    </div>
  );
};