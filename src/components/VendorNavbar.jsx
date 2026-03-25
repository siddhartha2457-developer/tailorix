"use client"
import "./VendorNavbar.css"
import { Link } from "react-router-dom";
import logosign from "../assets/icons/logo-sign.png"


const VendorNavbar = ({ onNewRequestsClick, requestCount = 4 }) => {
  return (
    <nav className="vendor-navbar-vd">
      <div className="navbar-container-vd">
        {/* Logo Section */}
         
          {/* Left - Logo */}
          <Link
                  to="/"
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                    display: "inline-block"
                  }}
                >
          <div className="navbar-logo">
            <img src={logosign || "/placeholder.svg"} alt="logo-sign" />
            <h4>Tailorix</h4>
          </div>
          </Link>
        {/* <div className="logo-section-vd">
          <div className="logo-icon-vd">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L8 6H4C2.9 6 2 6.9 2 8V20C2 21.1 2.9 22 4 22H20C21.1 22 22 21.1 22 20V8C22 6.9 21.1 6 20 6H16L12 2Z"
                fill="#e91e63"
              />
              <circle cx="8" cy="12" r="2" fill="white" />
              <circle cx="16" cy="12" r="2" fill="white" />
              <circle cx="12" cy="16" r="2" fill="white" />
              <circle cx="12" cy="8" r="2" fill="white" />
            </svg>
          </div>
          <span className="logo-text-vd">Tailorix</span>
        </div> */}

        {/* Title Section */}
        <div className="title-section-vd">
          <h1 className="dashboard-title-vd">Vendor's Dashboard</h1>
        </div>

        {/* Actions Section */}
        <div className="actions-section-vd">
          <button className="new-requests-btn-vd" onClick={onNewRequestsClick}>
            <span className="requests-text-vd">New Requests</span>
            {requestCount > 0 && <span className="notification-badge-vd">{requestCount}</span>}
          </button>
          <button className="chat-btn-vd">Chat</button>
        </div>
      </div>
    </nav>
  )
}

export default VendorNavbar
