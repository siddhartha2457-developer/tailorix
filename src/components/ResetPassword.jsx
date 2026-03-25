"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Eye, EyeOff, Lock, CheckCircle, AlertCircle } from "lucide-react"
import "./ResetPassword.css"

const ResetPassword = () => {
  const { token } = useParams() // Extract token from URL
  const navigate = useNavigate()

  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState("") // 'success' or 'error'
  const [isTokenValid, setIsTokenValid] = useState(true)

  useEffect(() => {
    // Validate token format (basic check)
    if (!token || token.length < 32) {
      setIsTokenValid(false)
      setMessage("Invalid or expired reset link. Please request a new password reset.")
      setMessageType("error")
    }
  }, [token])

  const toggleNewPasswordVisibility = () => {
    setShowNewPassword(!showNewPassword)
  }

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword)
  }

  const validatePassword = (password) => {
    if (password.length < 6) {
      return "Password must be at least 6 characters long"
    }
    if (!/(?=.*[a-z])/.test(password)) {
      return "Password must contain at least one lowercase letter"
    }
    if (!/(?=.*[A-Z])/.test(password)) {
      return "Password must contain at least one uppercase letter"
    }
    if (!/(?=.*\d)/.test(password)) {
      return "Password must contain at least one number"
    }
    return null
  }

  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      setMessage("Please fill in both password fields.")
      setMessageType("error")
      return
    }

    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match.")
      setMessageType("error")
      return
    }

    const passwordError = validatePassword(newPassword)
    if (passwordError) {
      setMessage(passwordError)
      setMessageType("error")
      return
    }

    setLoading(true)
    setMessage("")

    try {
      const res = await fetch("https://dashboard.tailorix.in/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: token,
          password: newPassword,
        }),
      })

      const result = await res.json()

      if (result.success) {
        setMessage("Password reset successfully! Redirecting to login...")
        setMessageType("success")

        // Redirect to home page after 3 seconds
        setTimeout(() => {
          navigate("/", { replace: true })
        }, 3000)
      } else {
        setMessage(result.message || "Password reset failed. The link may be expired.")
        setMessageType("error")
      }
    } catch (err) {
      setMessage("Network error. Please check your connection and try again.")
      setMessageType("error")
    }

    setLoading(false)
  }

  const handleBackToHome = () => {
    navigate("/", { replace: true })
  }

  const getPasswordStrength = (password) => {
    let strength = 0
    if (password.length >= 6) strength++
    if (/(?=.*[a-z])/.test(password)) strength++
    if (/(?=.*[A-Z])/.test(password)) strength++
    if (/(?=.*\d)/.test(password)) strength++
    if (/(?=.*[@$!%*?&])/.test(password)) strength++

    return strength
  }

  const getStrengthLabel = (strength) => {
    switch (strength) {
      case 0:
      case 1:
        return { label: "Weak", color: "#ef4444" }
      case 2:
        return { label: "Fair", color: "#f59e0b" }
      case 3:
        return { label: "Good", color: "#10b981" }
      case 4:
      case 5:
        return { label: "Strong", color: "#059669" }
      default:
        return { label: "Weak", color: "#ef4444" }
    }
  }

  const passwordStrength = getPasswordStrength(newPassword)
  const strengthInfo = getStrengthLabel(passwordStrength)

  return (
    <div className="reset-password-container">
      <div className="reset-password-card">
        <div className="reset-password-header">
          {/* <div className="logo-section">
            <div className="logo-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <circle cx="8" cy="8" r="3" fill="#e91e63" />
                <circle cx="16" cy="8" r="3" fill="#e91e63" />
                <circle cx="8" cy="16" r="3" fill="#e91e63" />
                <circle cx="16" cy="16" r="3" fill="#e91e63" />
              </svg>
            </div>
            <h1 className="logo-text">Tailorix</h1>
          </div> */}

          <div className="reset-header-content">
            <div className="reset-icon">
              <Lock size={24} />
            </div>
            <h2 className="reset-title">Reset Your Password</h2>
            <p className="reset-subtitle">Enter your new password below to secure your account</p>
          </div>
        </div>

        <div className="reset-password-content">
          {message && (
            <div className={`form-message ${messageType}`}>
              {messageType === "success" ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
              <span>{message}</span>
            </div>
          )}

          {isTokenValid && messageType !== "success" && (
            <>
              <div className="input-section">
                <label className="input-label">New Password</label>
                <div className="input-container">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="password-input"
                    placeholder="Enter your new password"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={toggleNewPasswordVisibility}
                    className="password-toggle-btn"
                    disabled={loading}
                  >
                    {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {newPassword && (
                  <div className="password-strength">
                    <div className="strength-bar">
                      <div
                        className="strength-fill"
                        style={{
                          width: `${(passwordStrength / 5) * 100}%`,
                          backgroundColor: strengthInfo.color,
                        }}
                      />
                    </div>
                    <span className="strength-label" style={{ color: strengthInfo.color }}>
                      {strengthInfo.label}
                    </span>
                  </div>
                )}
              </div>

              <div className="input-section">
                <label className="input-label">Confirm New Password</label>
                <div className="input-container">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="password-input"
                    placeholder="Confirm your new password"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={toggleConfirmPasswordVisibility}
                    className="password-toggle-btn"
                    disabled={loading}
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {confirmPassword && (
                  <div className="password-match">
                    {newPassword === confirmPassword ? (
                      <span className="match-success">
                        <CheckCircle size={14} />
                        Passwords match
                      </span>
                    ) : (
                      <span className="match-error">
                        <AlertCircle size={14} />
                        Passwords do not match
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* <div className="password-requirements">
                <p className="requirements-title">Password must contain:</p>
                <ul className="requirements-list">
                  <li className={newPassword.length >= 6 ? "valid" : ""}>At least 6 characters</li>
                  <li className={/(?=.*[a-z])/.test(newPassword) ? "valid" : ""}>One lowercase letter</li>
                  <li className={/(?=.*[A-Z])/.test(newPassword) ? "valid" : ""}>One uppercase letter</li>
                  <li className={/(?=.*\d)/.test(newPassword) ? "valid" : ""}>One number</li>
                </ul>
              </div> */}

              <button
                className="reset-submit-btn"
                onClick={handleResetPassword}
                disabled={loading || !newPassword || !confirmPassword || newPassword !== confirmPassword}
              >
                {loading ? (
                  <>
                    <div className="btn-spinner" />
                    Resetting Password...
                  </>
                ) : (
                  "Reset Password"
                )}
              </button>
            </>
          )}

          <div className="reset-footer">
            <button className="back-to-home-btn" onClick={handleBackToHome} disabled={loading}>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResetPassword
