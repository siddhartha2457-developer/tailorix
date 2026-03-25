import { useState, useRef } from "react"
import "./OTPModal.css"

const OTPModal = ({ isOpen, onClose }) => {
  const [mobileNumber, setMobileNumber] = useState("")
  const [otp, setOtp] = useState(["", "", "", ""])
  const [isOtpSent, setIsOtpSent] = useState(true) // Assuming OTP is already sent in the screenshot
  const otpRefs = useRef([])

  const handleMobileNumberChange = (e) => {
    const value = e.target.value.replace(/\D/g, "") // Only allow digits
    if (value.length <= 10) {
      setMobileNumber(value)
    }
  }

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return // Only allow single digit

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 3) {
      otpRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    // Handle backspace to move to previous input
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus()
    }
  }

  const handleSendOtp = () => {
    if (mobileNumber.length === 10) {
      setIsOtpSent(true)
      console.log("OTP sent to:", `+91${mobileNumber}`)
      // Here you would typically make an API call to send OTP
    }
  }

  const handleLogin = () => {
    const otpValue = otp.join("")
    if (otpValue.length === 4) {
      console.log("Login attempted with:", {
        mobile: `+91${mobileNumber}`,
        otp: otpValue,
      })
      // Here you would typically verify OTP with your backend
      // alert("Login successful")
      onClose()
    } else {
      alert("Please enter complete OTP")
    }
  }

  const handleLoginAsTailor = () => {
    console.log("Redirect to tailor login")
    // Handle tailor login redirect
  }

  if (!isOpen) return null

  return (
    <div className="otp-modal-overlay" onClick={onClose}>
      <div className="otp-modal" onClick={(e) => e.stopPropagation()}>
        <div className="otp-modal-content">
          <h2 className="otp-title">Login with mobile number that will help you find best tailor near you</h2>

          <div className="mobile-input-section">
            <label className="input-label">Enter Mobile Number</label>
            <div className="mobile-input-container">
              <span className="country-code">+91</span>
              <input
                type="tel"
                value={mobileNumber}
                onChange={handleMobileNumberChange}
                className="mobile-input"
                placeholder="Enter mobile number"
                maxLength="10"
              />
              <button className="refresh-btn" onClick={handleSendOtp}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                  <path d="M21 3v5h-5" />
                  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                  <path d="M3 21v-5h5" />
                </svg>
              </button>
            </div>
          </div>

          {isOtpSent && (
            <div className="otp-input-section">
              <label className="input-label" style={{textAlign:"center"}}>Enter OTP</label>
              <div className="otp-inputs">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (otpRefs.current[index] = el)}
                    type="number"
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="otp-digit-input"
                    maxLength="1"
                  />
                ))}
              </div>
            </div>
          )}

          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>

          <button className="tailor-login-btn" onClick={handleLoginAsTailor}>
            Login as a Tailor
          </button>
        </div>
      </div>
    </div>
  )
}

export default OTPModal
