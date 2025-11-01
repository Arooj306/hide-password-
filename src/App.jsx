import React, { useState } from 'react'
import SignInPopup from './components/SignInPopup'
import './index.css'

export default function App() {
  const [showPopup, setShowPopup] = useState(false)

  return (
    <div className="app-container">
      <button className="open-btn" onClick={() => setShowPopup(true)}>
        Sign In
      </button>

      {showPopup && (
        <SignInPopup onClose={() => setShowPopup(false)} />
      )}
    </div>
  )
}
