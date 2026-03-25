import { useState } from "react"
import "./EmailVerificationModal.css"
import { Eye, EyeOff, Mail } from "lucide-react" // Import Lucide icon
import { useNavigate } from "react-router-dom"
import { getApiUrl, ENDPOINTS } from "../config/api"

const EmailVerificationModal = ({ isOpen, onClose, initialMode = "login" }) => {
  const [mode, setMode] = useState(initialMode) // 'login', 'signup-personal', 'signup-address', 'otp', 'forgot-password', 'reset-password', 'google-phone'
  const [email, setEmail] = useState("")

   const navigate = useNavigate();
  const [password, setPassword] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [phone, setPhone] = useState("")
  const [gender, setGender] = useState("")
  const [address, setAddress] = useState({
    street: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
  })
  const [otp, setOtp] = useState("")
  const [resetToken, setResetToken] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)

  const handleAddressChange = (e) => {
    const { name, value } = e.target
    setAddress((prev) => ({ ...prev, [name]: value }))
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  const toggleNewPasswordVisibility = () => {
    setShowNewPassword(!showNewPassword)
  }

  const handleLogin = async () => {
    if (!email || !password) {
      setMessage("Please enter both email and password.")
      return
    }
    setLoading(true)
    setMessage("")
    try {
      const res = await fetch(getApiUrl(ENDPOINTS.LOGIN), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      const result = await res.json()
      if (result.success && result.data && result.data.token) {
        localStorage.setItem("token", result.data.token)
        setMessage("Login successful!")

        onClose()
        navigate("/", { replace: true }) // This re-navigates and replaces history
        window.location.reload()         // Then reload

        // navigate("/") // Redirect to dashboard or home page
      } else {
        setMessage(result.message || "Login failed.")
      }
    } catch (err) {
      setMessage("Network error. Please try again.")
    }
    setLoading(false)
  }

  const handleGoogleLogin = () => {
    // Redirect to Google OAuth endpoint
    const googleAuthUrl = getApiUrl(ENDPOINTS.GOOGLE_OAUTH);
    window.location.href = googleAuthUrl;
  }

  const handleGooglePhoneSubmit = async () => {
    if (!phone) {
      setMessage("Please enter your phone number.");
      return;
    }
    
    setLoading(true);
    setMessage("");
    
    try {
      const token = localStorage.getItem('token');
      const userInfo = JSON.parse(localStorage.getItem('user') || '{}');
      
      const response = await fetch(getApiUrl(ENDPOINTS.COMPLETE_GOOGLE_PROFILE), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          phone: phone,
          gender: gender,
          role: userInfo.role || 'customer'
        })
      });

      const result = await response.json();

      if (result.success) {
        setMessage("Phone number added successfully!");
        // Update localStorage with new user info
        localStorage.setItem('user', JSON.stringify({
          ...userInfo,
          phone: phone,
          gender: gender
        }));
        
        // Close modal and redirect to home
        setTimeout(() => {
          onClose();
          navigate("/", { replace: true });
          window.location.reload();
        }, 2000);
      } else {
        setMessage(result.message || 'Failed to add phone number.');
      }
    } catch (error) {
      setMessage('Network error. Please try again.');
    }
    
    setLoading(false);
  }

  const handleSignupPersonalNext = () => {
    if (!firstName || !lastName || !email || !password || !phone || !gender) {
      setMessage("Please fill in all personal details.")
      return
    }
    setMessage("")
    setMode("signup-address") // Move to address step
  }

  const handleSignupAddressSubmit = async () => {
    if (!address.street || !address.city || !address.state || !address.pincode) {
      setMessage("Please fill in all address details.")
      return
    }

    setLoading(true)
    setMessage("")
    try {
      const res = await fetch(getApiUrl(ENDPOINTS.REGISTER), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          password,
          phone,
          role: "customer", // Default role for customer signup
          gender,
          address,
        }),
      })
      const result = await res.json()
      if (result.success) {
        setMessage("Signup successful! Please check your email for OTP.")
        setMode("otp") // Move to OTP verification step
      } else {
        setMessage(result.message || "Signup failed.")
      }
    } catch (err) {
      setMessage("Network error. Please try again.")
    }
    setLoading(false)
  }

  const handleSendOtp = async () => {
    setLoading(true)
    setMessage("")
    try {
      const res = await fetch(getApiUrl(ENDPOINTS.RESEND_OTP), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      const result = await res.json()
      if (result.success) {
        setMessage("OTP sent to your email.")
        setMode("otp")
      } else {
        setMessage(result.message || "Failed to send OTP.")
      }
    } catch (err) {
      setMessage("Network error. Please try again.")
    }
    setLoading(false)
  }

  const handleOtpVerification = async () => {
    if (!otp) {
      setMessage("Please enter the OTP.")
      return
    }
    setLoading(true)
    setMessage("")
    try {
      const res = await fetch(getApiUrl(ENDPOINTS.VERIFY_OTP), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      })
      const result = await res.json()
      if (result.success) {
        setMessage("Email verified successfully! You can now log in.")
        setMode("login") // After OTP, go back to login
        setOtp("") // Clear OTP field
      } else {
        setMessage(result.message || "OTP verification failed.")
      }
    } catch (err) {
      setMessage("Network error. Please try again.")
    }
    setLoading(false)
  }

  const handleForgotPassword = async () => {
    if (!email) {
      setMessage("Please enter your email address.")
      return
    }
    setLoading(true)
    setMessage("")
    try {
      const res = await fetch(getApiUrl(ENDPOINTS.FORGOT_PASSWORD), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      const result = await res.json()
      if (result.success) {
        setMessage("Password reset link sent to your email. Please check your inbox.")
        // Stay on forgot password screen to show success message
      } else {
        setMessage(result.message || "Failed to send reset link.")
      }
    } catch (err) {
      setMessage("Network error. Please try again.")
    }
    setLoading(false)
  }

  const handleResetPassword = async () => {
    if (!resetToken || !newPassword) {
      setMessage("Please enter both reset token and new password.")
      return
    }
    if (newPassword.length < 6) {
      setMessage("Password must be at least 6 characters long.")
      return
    }
    setLoading(true)
    setMessage("")
    try {
      const res = await fetch(getApiUrl(ENDPOINTS.RESET_PASSWORD), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: resetToken, password: newPassword }),
      })
      const result = await res.json()
      if (result.success) {
        setMessage("Password reset successfully! You can now log in with your new password.")
        setMode("login") // Go back to login
        setResetToken("")
        setNewPassword("")
      } else {
        setMessage(result.message || "Password reset failed.")
      }
    } catch (err) {
      setMessage("Network error. Please try again.")
    }
    setLoading(false)
  }

const handleNavigateToVendor = () => {
  onClose() // Close the modal first
  setTimeout(() => {
    navigate("/vendor")
  }, 300) // Delay navigation slightly after closing
}


  if (!isOpen) return null

  return (
    <div className="email-modal-overlay" onClick={onClose}>
      <div className="email-modal" onClick={(e) => e.stopPropagation()}>
        <div className="email-modal-content">
          <div className="email-modal-close-btn" onClick={onClose} title="Close">
  <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none">
    <line x1="6" y1="6" x2="18" y2="18" />
    <line x1="6" y1="18" x2="18" y2="6" />
  </svg>
</div>
          <h2 className="email-title">
            {mode === "login" && "Welcome Back!"}
            {mode === "signup-personal" && "Create Your Account"}
            {mode === "signup-address" && "Your Delivery Address"}
            {mode === "otp" && "Verify Your Email"}
            {mode === "forgot-password" && "Reset Your Password"}
            {mode === "reset-password" && "Set New Password"}
          </h2>

          {message && <div className="form-message">{message}</div>}

          {mode === "login" && (
            <>
              <div className="email-input-section">
                <label className="input-label">Email Address</label>
                <div className="email-input-container">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="email-input"
                    placeholder="your@example.com"
                  />
                  <div className="email-icon">
                    <Mail size={16} />
                  </div>
                </div>
              </div>
              <div className="email-input-section">
                <label className="input-label">Password</label>
                <div className="email-input-container">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="email-input"
                    placeholder="Enter your password"
                  />
                  <button type="button" onClick={togglePasswordVisibility} className="password-toggle-btn">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button className="register-btn5" onClick={handleLogin} disabled={loading}>
                {loading ? "Logging in..." : "Login"}
              </button>

              <div className="divider-section">
                <div className="divider-line"></div>
                <span className="divider-text">or</span>
                <div className="divider-line"></div>
              </div>

              {/* Google OAuth Button */}
              <button 
                type="button" 
                className="google-oauth-btn" 
                onClick={handleGoogleLogin}
                disabled={loading}
              >
                <svg className="google-icon" viewBox="0 0 24 24" width="24" height="24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>

              <div className="helper-links">
                <button
  className="toggle-mode-btn vendor-link"
  onClick={(e) => {
    e.stopPropagation()
    console.log("Vendor button clicked")
    handleNavigateToVendor()
  }}
>
  Join as a Tailor
</button>
                <button className="toggle-mode-btn" onClick={() => setMode("signup-personal")}>
                  New User? Create an account
                </button>
                <button className="toggle-mode-btn" onClick={() => setMode("forgot-password")}>
                  Forgot Password?
                </button>
              </div>
            </>
          )}

          {mode === "forgot-password" && (
            <>
              <div className="email-input-section">
                <label className="input-label">Email Address</label>
                <div className="email-input-container">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="email-input"
                    placeholder="Enter your email address"
                  />
                  <div className="email-icon">
                    <Mail size={16} />
                  </div>
                </div>
              </div>
              <button className="register-btn5" onClick={handleForgotPassword} disabled={loading}>
                {loading ? "Sending..." : "Send Reset Link"}
              </button>
              <button className="toggle-mode-btn" onClick={() => setMode("login")}>
                Back to Login
              </button>
              <button className="toggle-mode-btn" onClick={() => setMode("reset-password")}>
                Have a reset token? Enter it here
              </button>
            </>
          )}

          {mode === "reset-password" && (
            <>
              <div className="email-input-section">
                <label className="input-label">Reset Token</label>
                <div className="email-input-container">
                  <input
                    type="text"
                    value={resetToken}
                    onChange={(e) => setResetToken(e.target.value)}
                    className="email-input"
                    placeholder="Enter reset token from email"
                  />
                </div>
              </div>
              <div className="email-input-section">
                <label className="input-label">New Password</label>
                <div className="email-input-container">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="email-input"
                    placeholder="Enter new password"
                  />
                  <button type="button" onClick={toggleNewPasswordVisibility} className="password-toggle-btn">
                    {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button className="register-btn5" onClick={handleResetPassword} disabled={loading}>
                {loading ? "Resetting..." : "Reset Password"}
              </button>
              <button className="toggle-mode-btn" onClick={() => setMode("forgot-password")}>
                Back to Forgot Password
              </button>
              <button className="toggle-mode-btn" onClick={() => setMode("login")}>
                Back to Login
              </button>
            </>
          )}

          {mode === "signup-personal" && (
            <>
              <div className="email-input-section">
                <label className="input-label">First Name</label>
                <div className="email-input-container">
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="email-input"
                    placeholder="Your first name"
                  />
                </div>
              </div>
              <div className="email-input-section">
                <label className="input-label">Last Name</label>
                <div className="email-input-container">
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="email-input"
                    placeholder="Your last name"
                  />
                </div>
              </div>
              <div className="email-input-section">
                <label className="input-label">Email Address</label>
                <div className="email-input-container">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="email-input"
                    placeholder="your@example.com"
                  />
                  <div className="email-icon">
                    <Mail size={16} />
                  </div>
                </div>
              </div>
              <div className="email-input-section">
                <label className="input-label">Password</label>
                <div className="email-input-container">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="email-input"
                    placeholder="Create a password"
                  />
                  <button type="button" onClick={togglePasswordVisibility} className="password-toggle-btn">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div className="email-input-section">
                <label className="input-label">Phone Number</label>
                <div className="email-input-container">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="email-input"
                    placeholder="e.g., 9876543210"
                  />
                </div>
              </div>
              <div className="email-input-section">
                <label className="input-label">Gender</label>
                <div className="email-input-container">
                  <select value={gender} onChange={(e) => setGender(e.target.value)} className="email-input">
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <button className="register-btn5" onClick={handleSignupPersonalNext}>
                Next: Address Details
              </button>
              <button className="toggle-mode-btn" onClick={() => setMode("login")}>
                Already have an account? Login
              </button>
            </>
          )}

          {mode === "signup-address" && (
            <>
              <button
                className="email-modal-back-btn"
                onClick={() => setMode("signup-personal")}
                type="button"
                title="Back"
                style={{ marginBottom: 16 }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                Back
              </button>
              <div className="address-section">
                <div className="email-input-section">
                  <label className="input-label">Street</label>
                  <div className="email-input-container">
                    <input
                      type="text"
                      name="street"
                      value={address.street}
                      onChange={handleAddressChange}
                      className="email-input"
                      placeholder="Street name and house number"
                    />
                  </div>
                </div>
                <div className="email-input-section">
                  <label className="input-label">Landmark (Optional)</label>
                  <div className="email-input-container">
                    <input
                      type="text"
                      name="landmark"
                      value={address.landmark}
                      onChange={handleAddressChange}
                      className="email-input"
                      placeholder="e.g., Near Central Park"
                    />
                  </div>
                </div>
                <div className="email-input-section">
                  <label className="input-label">City</label>
                  <div className="email-input-container">
                    <input
                      type="text"
                      name="city"
                      value={address.city}
                      onChange={handleAddressChange}
                      className="email-input"
                      placeholder="e.g., Delhi"
                    />
                  </div>
                </div>
                <div className="email-input-section">
                  <label className="input-label">State</label>
                  <div className="email-input-container">
                    <input
                      type="text"
                      name="state"
                      value={address.state}
                      onChange={handleAddressChange}
                      className="email-input"
                      placeholder="e.g., Delhi"
                    />
                  </div>
                </div>
                <div className="email-input-section">
                  <label className="input-label">Pincode</label>
                  <div className="email-input-container">
                    <input
                      type="text"
                      name="pincode"
                      value={address.pincode}
                      onChange={handleAddressChange}
                      className="email-input"
                      placeholder="e.g., 110001"
                    />
                  </div>
                </div>
              </div>
              <button className="register-btn5" onClick={handleSignupAddressSubmit} disabled={loading}>
                {loading ? "Signing up..." : "Sign Up"}
              </button>
              <button className="toggle-mode-btn" onClick={() => setMode("signup-personal")}>
                Back to Personal Details
              </button>
            </>
          )}

          {mode === "otp" && (
            <>
              <div className="email-input-section">
                <label className="input-label">Enter OTP</label>
                <div className="email-input-container">
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="email-input"
                    placeholder="Enter 6-digit OTP"
                    maxLength="6"
                  />
                </div>
              </div>
              <button className="register-btn5" onClick={handleOtpVerification} disabled={loading}>
                {loading ? "Verifying..." : "Verify OTP"}
              </button>
              <button className="toggle-mode-btn" onClick={handleSendOtp} disabled={loading}>
                Resend OTP
              </button>
            </>
          )}

          {mode === "google-phone" && (
            <>
              <h2 className="modal-title">Complete Your Profile</h2>
              <p className="modal-subtitle">Please provide your phone number and gender to complete the setup</p>
              
              <div className="email-input-section">
                <label className="input-label">Phone Number *</label>
                <div className="email-input-container">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="email-input"
                    placeholder="Enter your phone number"
                    required
                  />
                </div>
              </div>

              <div className="email-input-section">
                <label className="input-label">Gender</label>
                <div className="email-input-container">
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="email-input"
                  >
                    <option value="">Select Gender (Optional)</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              
              <button className="register-btn5" onClick={handleGooglePhoneSubmit} disabled={loading}>
                {loading ? "Completing..." : "Complete Setup"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default EmailVerificationModal
