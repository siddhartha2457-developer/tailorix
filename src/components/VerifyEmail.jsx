"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import "./VerifyEmail.css"

const VerifyEmail = () => {
  const { id: userEmail } = useParams() // Get email from URL params
  const navigate = useNavigate()
  const [step, setStep] = useState("input") // 'input', 'verifying', 'success', 'error'
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [userInfo, setUserInfo] = useState(null)
  const [isResending, setIsResending] = useState(false)
  const [countdown, setCountdown] = useState(0)

  useEffect(() => {
    console.log("VerifyEmail component mounted")
    console.log("Email from URL params:", userEmail)

    if (userEmail) {
      // Decode email if it's URL encoded
      const decodedEmail = decodeURIComponent(userEmail)
      setEmail(decodedEmail)
      console.log("Decoded email:", decodedEmail)
    }
  }, [userEmail])

  // Countdown timer for resend button
  useEffect(() => {
    let timer
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000)
    }
    return () => clearTimeout(timer)
  }, [countdown])

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return // Prevent multiple characters

    const newOtp = [...otp]
    newOtp[index] = value

    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      if (nextInput) nextInput.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`)
      if (prevInput) prevInput.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData("text").slice(0, 6)
    const newOtp = [...otp]

    for (let i = 0; i < pastedData.length && i < 6; i++) {
      if (/^\d$/.test(pastedData[i])) {
        newOtp[i] = pastedData[i]
      }
    }

    setOtp(newOtp)

    // Focus the next empty input or the last input
    const nextEmptyIndex = newOtp.findIndex((digit) => !digit)
    const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex
    const inputToFocus = document.getElementById(`otp-${focusIndex}`)
    if (inputToFocus) inputToFocus.focus()
  }

  const verifyOTP = async () => {
    const otpString = otp.join("")

    if (otpString.length !== 6) {
      setMessage("Please enter all 6 digits")
      return
    }

    if (!email) {
      setMessage("Email is required")
      return
    }

    setStep("verifying")
    setMessage("")

    try {
      console.log("Verifying OTP:", { email, otp: otpString })

      const apiUrl = import.meta.env.VITE_API_URL || "https://dashboard.tailorix.in"
      const response = await fetch(`${apiUrl}/api/auth/verify-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          otp: otpString,
        }),
      })

      const data = await response.json()
      console.log("OTP verification response:", data)

      if (data.success) {
        setStep("success")
        setMessage(data.message)
        setUserInfo(data.data?.user)
        console.log("OTP verification successful!")
      } else {
        setStep("error")
        setMessage(data.message || "OTP verification failed")
        console.error("OTP verification failed:", data.message)
      }
    } catch (error) {
      console.error("OTP verification error:", error)
      setStep("error")

      if (error.name === "TypeError" && error.message.includes("fetch")) {
        setMessage("Cannot connect to server. Please check if the backend is running.")
      } else {
        setMessage("Failed to verify OTP. Please try again.")
      }
    }
  }

  const resendOTP = async () => {
    if (!email) {
      alert("Email is required")
      return
    }

    setIsResending(true)

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "https://dashboard.tailorix.in"
      const response = await fetch(`${apiUrl}/api/auth/resend-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (data.success) {
        setMessage("New OTP sent to your email!")
        setOtp(["", "", "", "", "", ""]) // Clear current OTP
        setCountdown(60) // Start 60-second countdown
        setStep("input") // Reset to input step
      } else {
        setMessage(data.message || "Failed to resend OTP")
      }
    } catch (error) {
      console.error("Resend OTP error:", error)
      setMessage("Failed to resend OTP")
    } finally {
      setIsResending(false)
    }
  }

  const handleLoginRedirect = () => {
    navigate("/login")
  }

  const handleHomeRedirect = () => {
    navigate("/")
  }

  return (
    <div className="verify-email-container-vf">
      <div className="verify-email-wrapper-vf">
        <div className="verify-email-card-vf">
          <div className="card-header-vf">
            <h1 className="card-title-vf">Email Verification</h1>
            <p className="card-subtitle-vf">Enter the 6-digit OTP sent to your email</p>
          </div>

          <div className="card-content-vf">
            {(step === "input" || step === "verifying") && (
              <div className="otp-section-vf">
                <div className="email-display-vf">
                  <p>
                    <strong>Email:</strong> {email}
                  </p>
                  <button
                    type="button"
                    className="change-email-btn-vf"
                    onClick={() => {
                      const newEmail = prompt("Enter your email:", email)
                      if (newEmail) setEmail(newEmail)
                    }}
                  >
                    Change Email
                  </button>
                </div>

                <div className="otp-inputs-vf">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]"
                      maxLength="1"
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={handlePaste}
                      className="otp-input-vf"
                      disabled={step === "verifying"}
                    />
                  ))}
                </div>

                {message && <p className="message-vf error-vf">{message}</p>}

                <div className="action-buttons-vf">
                  <button
                    onClick={verifyOTP}
                    disabled={step === "verifying" || otp.join("").length !== 6}
                    className="btn-vf btn-primary-vf"
                  >
                    {step === "verifying" ? (
                      <>
                        <div className="spinner-small"></div>
                        Verifying...
                      </>
                    ) : (
                      "Verify OTP"
                    )}
                  </button>

                  <button onClick={resendOTP} disabled={isResending || countdown > 0} className="btn-vf btn-outline-vf">
                    {isResending ? "Sending..." : countdown > 0 ? `Resend OTP (${countdown}s)` : "Resend OTP"}
                  </button>
                </div>

                <div className="help-text-vf">
                  <p>Didn't receive the OTP? Check your spam folder or click resend.</p>
                </div>
              </div>
            )}

            {step === "success" && (
              <div className="status-section-vf success-vf">
                {/* <div className="success-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12l2 2 4-4" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                </div> */}
                <h2 className="success-title">Email Verified Successfully!</h2>
                <p className="success-message">{message}</p>

                {/* {userInfo && (
                  <div className="user-info">
                    <p className="welcome-text">
                      Welcome, {userInfo.firstName} {userInfo.lastName}!
                    </p>
                    <p className="email-text">Your account ({userInfo.email}) is now verified.</p>
                    <p className="role-text">Role: {userInfo.role}</p>
                  </div>
                )} */}

                <div className="action-buttons">
                  <button onClick={handleLoginRedirect} className="btn btn-primary">
                    Continue to Login
                  </button>
                  <button onClick={handleHomeRedirect} className="btn btn-outline">
                    Go to Homepage
                  </button>
                </div>
              </div>
            )}

            {step === "error" && (
              <div className="status-section-vf error-vf">
                <div className="error-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="15" y1="9" x2="9" y2="15" />
                    <line x1="9" y1="9" x2="15" y2="15" />
                  </svg>
                </div>
                <h2 className="error-title">Verification Failed</h2>
                <p className="error-message">{message}</p>

                <div className="action-buttons">
                  <button
                    onClick={() => {
                      setStep("input")
                      setOtp(["", "", "", "", "", ""])
                      setMessage("")
                    }}
                    className="btn btn-primary"
                  >
                    Try Again
                  </button>
                  <button onClick={resendOTP} disabled={isResending} className="btn btn-outline">
                    {isResending ? "Sending..." : "Resend OTP"}
                  </button>
                  <button onClick={handleHomeRedirect} className="btn btn-outline">
                    Go to Homepage
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="help-section-vf">
          <p className="help-text-vf">Need help? Contact our support team</p>
        </div>
      </div>
    </div>
  )
}

export default VerifyEmail
