import React, { useContext, useState } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import "../styles/Login.css"

const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const { theme, toggleTheme } = useContext(ThemeContext)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="login-container">

      {!submitted ? (
        <div className={`login-card ${theme}`}>
          <h2>Login Form</h2>
          <button 
            type="button"
            className="theme-btn"
            onClick={toggleTheme}
          >
          Mode
          </button>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">
              Login
            </button>
          </form>
        </div>
      ) : (
        <div className="success-message">
          <h3>Login Successful!!</h3>
        </div>
      )}

    </div>
  )
}

export default Login