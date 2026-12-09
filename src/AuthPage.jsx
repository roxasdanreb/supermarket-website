import React, { useState } from 'react';
import { verifyPasswordResetCode } from './adminApi.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readUsers() {
  const users = JSON.parse(localStorage.getItem('shopnest_users') || '[]');
  if (!Array.isArray(users)) throw new Error('Saved account data is invalid. Please try again.');
  return users;
}

function PasswordField({ id, label, className, value, onChange, autoComplete, minLength }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="input-group has-password-toggle">
      <label className="sr-only" htmlFor={id}>{label}</label>
      <input id={id} className={className} type={visible ? 'text' : 'password'} placeholder={label} value={value} onChange={onChange} autoComplete={autoComplete} minLength={minLength} required />
      <button className={`password-toggle ${visible ? 'is-visible' : ''}`} type="button" onClick={() => setVisible((state) => !state)} aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible}>
        <svg className="password-eye" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path className="eye-shape" d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
          <circle className="eye-pupil" cx="12" cy="12" r="3" />
          <path className="eye-slash" d="M4 4 20 20" />
        </svg>
      </button>
    </div>
  );
}

export default function AuthPage({ initialMode }) {
  const signupPage = initialMode === 'signup';
  const [mode, setMode] = useState(signupPage ? 'signup' : 'login');
  const [feedback, setFeedback] = useState({ message: '', type: '' });
  const [loginIdentifier, setLoginIdentifier] = useState(
    new URLSearchParams(window.location.search).get('username') || '',
  );
  const [loginPassword, setLoginPassword] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoveryCode, setRecoveryCode] = useState('');
  const [recoveryPassword, setRecoveryPassword] = useState('');
  const [confirmRecoveryPassword, setConfirmRecoveryPassword] = useState('');
  const [resetBusy, setResetBusy] = useState(false);

  function show(message, type = 'error') {
    setFeedback({ message, type });
  }

  function submitLogin(event) {
    event.preventDefault();
    const identifier = loginIdentifier.trim();
    if (!identifier || !loginPassword) {
      show('Enter your username or email and password.');
      return;
    }

    let users;
    try {
      users = readUsers();
    } catch (error) {
      show(error.message);
      return;
    }

    const user = users.find((entry) => entry
      && ((typeof entry.username === 'string' && entry.username.toLowerCase() === identifier.toLowerCase())
        || (typeof entry.email === 'string' && entry.email.toLowerCase() === identifier.toLowerCase())));
    if (!user || user.password !== loginPassword) {
      show('The username/email or password is incorrect.');
      return;
    }

    try {
      localStorage.setItem('shopnest_current_user', JSON.stringify({
        username: typeof user.username === 'string' ? user.username : '',
        email: user.email,
      }));
    } catch (error) {
      console.error('Unable to save the ShopNest session.', error);
      show('Your session could not be saved in this browser. Check storage settings and try again.');
      return;
    }
    window.location.href = 'home.html';
  }

  function submitSignup(event) {
    event.preventDefault();
    const cleanUsername = username.trim();
    const cleanEmail = email.trim();
    if (!cleanUsername || cleanUsername.length > 30) {
      show('Please enter a username with no more than 30 characters.');
      return;
    }
    if (!emailPattern.test(cleanEmail)) {
      show('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      show('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      show('Passwords do not match. Please check again.');
      return;
    }

    let users;
    try {
      users = readUsers();
    } catch (error) {
      show(error.message);
      return;
    }
    const duplicate = users.some((entry) => entry && (
      (typeof entry.username === 'string' && entry.username.toLowerCase() === cleanUsername.toLowerCase())
      || (typeof entry.email === 'string' && entry.email.toLowerCase() === cleanEmail.toLowerCase())
    ));
    if (duplicate) {
      show('That username or email already has an account. Please log in instead.');
      return;
    }

    try {
      localStorage.setItem('shopnest_users', JSON.stringify([
        ...users,
        { username: cleanUsername, email: cleanEmail, password },
      ]));
    } catch (error) {
      console.error('Unable to save the ShopNest account.', error);
      show('Your account could not be saved in this browser. Check available storage and try again.');
      return;
    }

    show('Account created successfully! Switching to Login...', 'success');
    window.setTimeout(() => {
      window.location.href = `index.html?username=${encodeURIComponent(cleanUsername)}`;
    }, 650);
  }

  async function submitPasswordReset(event) {
    event.preventDefault();
    const cleanEmail = recoveryEmail.trim();
    if (!emailPattern.test(cleanEmail)) {
      show('Enter the email address used for this account.');
      return;
    }
    if (recoveryPassword.length < 6) {
      show('Your new password must be at least 6 characters long.');
      return;
    }
    if (recoveryPassword !== confirmRecoveryPassword) {
      show('Your new passwords do not match.');
      return;
    }

    let users;
    try {
      users = readUsers();
    } catch (error) {
      show(error.message);
      return;
    }
    const userIndex = users.findIndex((entry) => entry
      && typeof entry.email === 'string'
      && entry.email.toLowerCase() === cleanEmail.toLowerCase());
    if (userIndex === -1) {
      show('This browser does not have an account for that email address.');
      return;
    }

    const originalUsers = localStorage.getItem('shopnest_users') || '[]';
    const updatedUsers = users.slice();
    updatedUsers[userIndex] = { ...updatedUsers[userIndex], password: recoveryPassword };
    setResetBusy(true);
    try {
      localStorage.setItem('shopnest_users', JSON.stringify(updatedUsers));
      await verifyPasswordResetCode(cleanEmail, recoveryCode.trim());
    } catch (error) {
      try {
        localStorage.setItem('shopnest_users', originalUsers);
      } catch (restoreError) {
        console.error('Unable to restore the ShopNest account after a failed password reset.', restoreError);
        show('The password reset could not be completed. Contact staff before trying to sign in.');
        setResetBusy(false);
        return;
      }
      show(error.message);
      setResetBusy(false);
      return;
    }

    setLoginIdentifier(cleanEmail);
    setLoginPassword('');
    setRecoveryCode('');
    setRecoveryPassword('');
    setConfirmRecoveryPassword('');
    setMode('login');
    show('Your demo password was reset. Sign in with your new password.', 'success');
    setResetBusy(false);
  }

  return (
    <main className="page-wrapper">
      <div className="logo-wrapper" aria-label="ShopNest Logo">
        <img className="shopnest-logo-image" src="assets/shopnest-logo.svg" alt="ShopNest" />
      </div>
      {mode === 'recovery' ? (
        <section className="auth-card" aria-labelledby="recovery-heading">
          <div className="auth-view">
            <h1 id="recovery-heading" className="auth-title">RESET PASSWORD</h1>
            <p className="recovery-note">Ask a ShopNest administrator to verify your identity and issue a one-time recovery code. The code expires after 15 minutes. This demo reset only changes the account saved in this browser.</p>
            <form className="auth-form" onSubmit={submitPasswordReset} noValidate>
              <div className="input-group">
                <label className="sr-only" htmlFor="recovery-email">Account email</label>
                <input id="recovery-email" className="auth-input" type="email" placeholder="Enter your account email" value={recoveryEmail} onChange={(event) => setRecoveryEmail(event.target.value)} autoComplete="email" maxLength="254" required />
              </div>
              <PasswordField id="recovery-code" label="Enter your one-time recovery code" className="auth-input" value={recoveryCode} onChange={(event) => setRecoveryCode(event.target.value)} autoComplete="one-time-code" />
              <PasswordField id="recovery-new-password" label="Enter a new password" className="auth-input" value={recoveryPassword} onChange={(event) => setRecoveryPassword(event.target.value)} autoComplete="new-password" minLength={6} />
              <PasswordField id="recovery-confirm-password" label="Confirm your new password" className="auth-input" value={confirmRecoveryPassword} onChange={(event) => setConfirmRecoveryPassword(event.target.value)} autoComplete="new-password" minLength={6} />
              <div className={`feedback-message ${feedback.type}`} role="alert">{feedback.message}</div>
              <button className="auth-btn" type="submit" disabled={resetBusy}>{resetBusy ? 'VERIFYING…' : 'RESET PASSWORD'}</button>
            </form>
            <button className="forgot-link recovery-back" type="button" onClick={() => { setMode('login'); setFeedback({ message: '', type: '' }); }}>Back to login</button>
          </div>
        </section>
      ) : mode === 'login' ? (
        <section className="auth-card" aria-live="polite">
          <div id="login-view" className="auth-view">
            <h1 className="auth-title">LOGIN</h1>
            <form className="auth-form" onSubmit={submitLogin} noValidate>
              <div className="input-group">
                <label className="sr-only" htmlFor="login-username">Enter your username or email</label>
                <input id="login-username" className="auth-input" type="text" placeholder="Enter your username or email" value={loginIdentifier} onChange={(event) => setLoginIdentifier(event.target.value)} autoComplete="username" required />
              </div>
              <PasswordField id="login-password" label="Enter your password" className="auth-input" value={loginPassword} onChange={(event) => setLoginPassword(event.target.value)} autoComplete="current-password" />
              <div className="forgot-row"><button className="forgot-link" type="button" onClick={() => { setRecoveryEmail(emailPattern.test(loginIdentifier.trim()) ? loginIdentifier.trim() : ''); setFeedback({ message: '', type: '' }); setMode('recovery'); }}>Forgot Password?</button></div>
              <div className={`feedback-message ${feedback.type}`} role="alert">{feedback.message}</div>
              <button className="auth-btn" type="submit">LOGIN</button>
            </form>
            <p className="switch-prompt">Don’t have an account? <a className="switch-link" href="signup.html">Sign up.</a></p>
          </div>
        </section>
      ) : (
        <section className="signup-card" aria-labelledby="signup-heading">
          <h1 id="signup-heading" className="signup-title">SIGNUP</h1>
          <form className="signup-form" onSubmit={submitSignup} noValidate>
            <div className="input-group">
              <label className="sr-only" htmlFor="signup-username">Create your username</label>
              <input id="signup-username" className="signup-input" type="text" placeholder="Create your username" maxLength="30" value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required />
            </div>
            <div className="input-group">
              <label className="sr-only" htmlFor="signup-email">Enter your email address</label>
              <input id="signup-email" className="signup-input" type="email" placeholder="Enter your email address" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
            </div>
            <PasswordField id="signup-password" label="Create your password" className="signup-input" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" minLength={6} />
            <PasswordField id="signup-confirm-password" label="Confirm your password" className="signup-input" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" minLength={6} />
            <div className={`feedback-message ${feedback.type}`} role="alert">{feedback.message}</div>
            <button className="signup-btn" type="submit">SIGNUP</button>
          </form>
          <p className="login-prompt">Already have an account? <a href="index.html" className="login-link">Login.</a></p>
        </section>
      )}
    </main>
  );
}
