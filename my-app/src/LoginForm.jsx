import React from "react";
import "./LoginForm.css";

export default function LoginForm() {
  return (
    <div className="login-page">
      {/* Card */}
      <div className="login-card">
        {/* Heading */}
        <div className="login-heading">
          <h1>LifeBox NextGen</h1>
          <p>Secure Login Portal</p>
        </div>

        {/* Form */}
        <form className="login-form">
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="you@lifebox.com" />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" />
          </div>

          {/* Options */}
          <div className="form-options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#">Forgot password?</a>
          </div>

          {/* Button */}
          <button type="submit">Login</button>
        </form>

        {/* Footer */}
        <p className="login-footer">© 2026 LifeBox NextGen</p>
      </div>
    </div>
  );
}
