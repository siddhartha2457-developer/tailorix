"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "./mobilebottomnav.css"
import MobileProfilePopup from "./MobileProfilePopup"
import MobileEditProfile from "./MobileEditProfile"
import MobileTrackPopup from "./MobileTrackPopup"
import MobileFavouritePopup from "./MobileFavouritePopup"

const MobileBottomNav = () => {
  const [activeTab, setActiveTab] = useState("home")
  const [showProfilePopup, setShowProfilePopup] = useState(false)
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [showTrackPopup, setShowTrackPopup] = useState(false)
  const [showFavouritePopup, setShowFavouritePopup] = useState(false)
  const navigate = useNavigate();

  const navItems = [
    {
      id: "home",
      label: "Home",
      icon: (
        <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M1.64076 7.10508C1.23407 7.45367 1 7.96258 1 8.49823V16.1407C1 17.1541 1.82151 17.9756 2.8349 17.9756H4.89916C5.91254 17.9756 6.73405 17.1541 6.73405 16.1407V13.3884C6.73405 12.1216 7.76094 11.0947 9.02767 11.0947C10.2944 11.0947 11.3213 12.1216 11.3213 13.3884V16.1407C11.3213 17.1541 12.1428 17.9756 13.1562 17.9756H15.2205C16.2338 17.9756 17.0553 17.1541 17.0553 16.1407V8.49823C17.0553 7.96258 16.8213 7.45367 16.4146 7.10508L10.2218 1.79698C9.53466 1.208 8.52069 1.208 7.83354 1.79698L1.64076 7.10508Z"
            stroke="currentColor"
            strokeWidth="1.8349"
          />
        </svg>
      ),
    },
    {
      id: "favourite",
      label: "Favourite",
      icon: (
        <svg width="21" height="19" viewBox="0 0 21 19" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            opacity="1"
            d="M14.2167 1.08203C17.502 1.08203 19.7095 4.17043 19.7095 7.05156C19.7095 12.8864 10.5479 17.6641 10.3821 17.6641C10.2163 17.6641 1.05469 12.8864 1.05469 7.05156C1.05469 4.17043 3.26217 1.08203 6.54749 1.08203C8.43369 1.08203 9.66698 2.02513 10.3821 2.85424C11.0972 2.02513 12.3305 1.08203 14.2167 1.08203Z"
            stroke="currentColor"
            strokeWidth="2.07275"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      id: "track",
      label: "Track",
      icon: (
        <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g opacity="1">
            <path
              d="M9.42096 12.47C11.1314 12.47 12.5179 11.0835 12.5179 9.37305C12.5179 7.66258 11.1314 6.27606 9.42096 6.27606C7.71049 6.27606 6.32397 7.66258 6.32397 9.37305C6.32397 11.0835 7.71049 12.47 9.42096 12.47Z"
              fill="currentColor"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.41889 0.0820312C9.98904 0.0820312 10.4512 0.544225 10.4512 1.11436V2.21987C13.616 2.67256 16.1193 5.17586 16.572 8.34066H17.6775C18.2477 8.34066 18.7098 8.80283 18.7098 9.37299C18.7098 9.94314 18.2477 10.4053 17.6775 10.4053H16.572C16.1193 13.5701 13.616 16.0734 10.4512 16.5261V17.6316C10.4512 18.2018 9.98904 18.6639 9.41889 18.6639C8.84873 18.6639 8.38656 18.2018 8.38656 17.6316V16.5261C5.22176 16.0734 2.71845 13.5701 2.26577 10.4053H1.16026C0.590124 10.4053 0.12793 9.94314 0.12793 9.37299C0.12793 8.80283 0.590124 8.34066 1.16026 8.34066H2.26577C2.71845 5.17586 5.22176 2.67256 8.38656 2.21987V1.11436C8.38656 0.544225 8.84873 0.0820312 9.41889 0.0820312ZM4.25724 9.37299C4.25724 6.52229 6.56819 4.21134 9.41889 4.21134C12.2696 4.21134 14.5805 6.52229 14.5805 9.37299C14.5805 12.2237 12.2696 14.5346 9.41889 14.5346C6.56819 14.5346 4.25724 12.2237 4.25724 9.37299Z"
              fill="currentColor"
            />
          </g>
        </svg>
      ),
    },
    {
      id: "profile-user",
      label: "Profile",
      icon: (
        <svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g opacity="1">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M15.9084 16.7125H3.86748C3.2194 16.7125 2.74084 16.0731 2.98527 15.485C4.1194 12.7657 6.78383 11.2079 9.88748 11.2079C12.9921 11.2079 15.6565 12.7657 16.7906 15.485C17.0351 16.0731 16.5565 16.7125 15.9084 16.7125ZM6.14137 5.70316C6.14137 3.67927 7.82244 2.03337 9.88748 2.03337C11.9535 2.03337 13.6336 3.67927 13.6336 5.70316C13.6336 7.72705 11.9535 9.37296 9.88748 9.37296C7.82244 9.37296 6.14137 7.72705 6.14137 5.70316ZM19.0214 16.3786C18.3406 13.2969 16.2109 11.0225 13.4079 9.99037C14.8932 8.81879 15.7595 6.92424 15.4411 4.84989C15.0721 2.44342 13.0286 0.517737 10.5618 0.236998C7.15657 -0.151083 4.26831 2.4453 4.26831 5.70316C4.26831 7.43714 5.08871 8.9821 6.36801 9.99037C3.56405 11.0225 1.43532 13.2969 0.753525 16.3786C0.506281 17.4988 1.42783 18.5474 2.59755 18.5474H17.1774C18.3481 18.5474 19.2696 17.4988 19.0214 16.3786Z"
              fill="currentColor"
            />
          </g>
        </svg>
      ),
    },
  ]

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);

    if (tabId === "home") {
      setShowFavouritePopup(false);
      setShowProfilePopup(false);
      setShowEditProfile(false);
      setShowTrackPopup(false);
      navigate("/");
    } else if (tabId === "favourite") {
      setShowFavouritePopup(true);
      setShowProfilePopup(false);
      setShowEditProfile(false);
      setShowTrackPopup(false);
    } else if (tabId === "track") {
      setShowTrackPopup(true);
      setShowFavouritePopup(false);
      setShowProfilePopup(false);
      setShowEditProfile(false);
    } else if (tabId === "profile-user") {
      setShowProfilePopup(true);
      setShowFavouritePopup(false);
      setShowEditProfile(false);
      setShowTrackPopup(false);
    }
  };

  const handleCloseFavouritePopup = () => {
    setShowFavouritePopup(false)
    // Do NOT setActiveTab("home") here
  }

  const handleCloseProfilePopup = () => {
    setShowProfilePopup(false)
    // Do NOT setActiveTab("home") here
  }

  const handleEditClick = () => {
    setShowProfilePopup(false)
    setShowEditProfile(true)
  }

  const handleCloseEditProfile = () => {
    setShowEditProfile(false)
  }

  const handleBackFromEditProfile = () => {
    setShowEditProfile(false)
    setShowProfilePopup(true)
    setActiveTab("profile-user")
  }

  const handleCloseTrackPopup = () => {
    setShowTrackPopup(false)
    // Do NOT setActiveTab("home") here
  }

  return (
    <>
      <nav className="mobile-bottom-nav">
        <div className="mobile-bottom-nav-container">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => handleTabClick(item.id)}
              aria-label={item.label}
            >
              <div className="indicator-bar"></div>
              <div className="nav-icon">{item.icon}</div>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {showFavouritePopup && <MobileFavouritePopup onClose={handleCloseFavouritePopup} />}
      {showProfilePopup && <MobileProfilePopup onClose={handleCloseProfilePopup} onEditClick={handleEditClick} />}
      {showEditProfile && <MobileEditProfile onClose={handleCloseEditProfile} onBack={handleBackFromEditProfile} />}
      {showTrackPopup && <MobileTrackPopup onClose={handleCloseTrackPopup} />}
    </>
  )
}

export default MobileBottomNav
