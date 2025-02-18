import React, { useState } from 'react';
import styles from "../pages/password_reset/EmailVerification.module.css";
import lock from "../pages/password_reset/assets/lock.svg";
import mailIcon from "../pages/password_reset/assets/mail-1.png";
import more from "../pages/password_reset/assets/more.svg";
import star from "../pages/password_reset/assets/star.svg";

export const PasswordReset = () => {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [step, setStep] = useState('email'); 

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

  const handleEmailSubmit = () => {
    if (validateEmail()) {
      setStep('reset');
      setError('');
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

  const handlePasswordReset = () => {
    if (validatePassword()) {
      alert('Password reset successful!');
      // You can add redirect logic here when backend is setup 
      // window.location.href = '/login';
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
              <h1 className={styles.title}>Create New Pasword</h1>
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
                  placeholder="Retype password"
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