import "./PartnerSection.css"
import { Link } from "react-router-dom"

const PartnerSection = () => {
  return (
    <div className="partner-container">
      {/* Main Partner Section */}
      <div className="partner-main-section">
        <div className="partner-content">
          <h1 className="partner-title">
            Partner with Tailorix
            <br />
            and grow your business
          </h1>
          <p className="partner-subtitle">Register Free your business and get more orders online</p>
          <Link
                  to="/vendor"
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                    display: "inline-block"
                  }}
                >
          <button className="register-btn">Register Your Business</button>
          </Link>
        </div>
      </div>

      {/* Overlapping Get Started Section */}
      <div className="get-started-section">
        <div className="get-started-content">
          <div className="get-started-header">
            <h2 className="get-started-title">Get Started - It only takes 10 minutes</h2>
            <p className="get-started-subtitle">Please keep this documents and details ready for a smooth sign-up</p>
          </div>

          <div className="get-started-body">
            {/* Left side - Requirements list */}
            <div className="requirements-list">
              <div className="requirement-item">
                <div className="check-icon">✓</div>
                <div className="requirement-content">
                  <h4 className="requirement-title">Aadhar card</h4>
                  <p className="requirement-desc">Govt issued ID proof</p>
                </div>
              </div>

              <div className="requirement-item">
                <div className="check-icon">✓</div>
                <div className="requirement-content">
                  <h4 className="requirement-title">Mobile Number</h4>
                  <p className="requirement-desc">To verify contact numbers</p>
                </div>
              </div>

              <div className="requirement-item">
                <div className="check-icon">✓</div>
                <div className="requirement-content">
                  <h4 className="requirement-title">Gmail</h4>
                  <p className="requirement-desc">For Email Login</p>
                </div>
              </div>

              <div className="requirement-item">
                <div className="check-icon">✓</div>
                <div className="requirement-content">
                  <h4 className="requirement-title">Tailor's Photo</h4>
                  <p className="requirement-desc">Upload your recent face</p>
                </div>
              </div>

              <div className="requirement-item">
                <div className="check-icon">✓</div>
                <div className="requirement-content">
                  <h4 className="requirement-title">Business Address</h4>
                  <p className="requirement-desc">Customers can reach you directly</p>
                </div>
              </div>
            </div>

            {/* Right side - Video placeholder */}
            <div className="video-section">
              <a
                href="https://youtu.be/z7nHEMI1bkw"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "block", textDecoration: "none", color: "inherit", width: "100%" }}
              >
                <div className="video-placeholder">
                  <div className="play-button">
                    <div className="play-icon">▶</div>
                  </div>
                  {/* Space for your video/icon */}
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PartnerSection
