import React, { useState } from 'react'

export default function SignInPopup({ onClose }) {
  const [showPassword, setShowPassword] = useState(false)

  const togglePassword = () => setShowPassword(!showPassword)

  return (
    <div className="popup-overlay">
      <div className="popup">
        <h2>Sign In</h2>
        <form>
          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <div className="password-field">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              required
            />
            <button
              type="button"
              onClick={togglePassword}
              className="toggle-btn"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          <button type="submit" className="submit-btn">Login</button>
        </form>

        <button className="close-btn" onClick={onClose}>×</button>
      </div>
    </div>
  )
}
