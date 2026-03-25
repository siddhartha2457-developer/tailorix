"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "./AdminLogin.css"
import login from  "../assets/imagess/login.png"

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const navigate = useNavigate()

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch("https://dashboard.tailorix.in/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      })
      const result = await res.json()
      if (
        result.success &&
        result.data &&
        result.data.user &&
        result.data.user.role === "admin"
      ) {
        localStorage.setItem("adminToken", result.data.token)
        alert("Admin login successful!")
        navigate("/admindash")
      } else if (result.success) {
        alert("Access denied: Only admin can login here.")
      } else {
        alert(result.message || "Login failed")
      }
    } catch (err) {
      alert("Network error")
    }
  }

  return (
    <div className="admin-login-container">
      {/* Left Side - Building Image with Logo */}
      <div className="admin-login-left">
        <div className="building-image-container">
          <img src={login} alt="Tailorix Building" className="building-image" />
          <div className="logo-overlay">
            {/* <div className="tailorix-logo">
              <div className="logo-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <circle cx="8" cy="8" r="3" fill="#e91e63" />
                  <circle cx="16" cy="8" r="3" fill="#e91e63" />
                  <circle cx="8" cy="16" r="3" fill="#e91e63" />
                  <circle cx="16" cy="16" r="3" fill="#e91e63" />
                </svg>
              </div>
              <span className="logo-text">Tailorix</span>
            </div> */}
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="admin-login-right">
        <div className="login-form-container">
          <h1 className="login-title">Admin Login</h1>

          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label className="form-label">Enter ID</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="Example@tailorix.in"
                className="form-input-ad"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Enter Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                placeholder="••••••••"
                className="form-input-ad"
                required
              />
            </div>

            <button type="submit" className="login-button">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin
