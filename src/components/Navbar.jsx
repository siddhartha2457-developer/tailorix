"use client"
import { useState, useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"
import "@fontsource/baloo-2/700.css"
import headphone from "../assets/icons/headphone.png"
import user from "../assets/icons/user.png"
import tailor from "../assets/icons/tailor.png"
import logosign from "../assets/icons/logo-sign.png"
import track from "../assets/icons/track2.png"
import lovd from "../assets/icons/lovd.png"
import searchIcon from "../assets/icons/search-icon.png"
import ProfilePopup from "./ProfilePopup"
import TrackPopup from "./TrackPopup"
import FavouritePopup from "./FavouritePopup"
import { Link } from "react-router-dom"
import "./Navbar.css"
import "./NavbarSearch.css"
import "../assets/fonts/font.css"

const Navbar = () => {
  const [showProfile, setShowProfile] = useState(false)
  const [showTrack, setShowTrack] = useState(false)
  const [showFavourite, setShowFavourite] = useState(false)
  const [showLocationPopup, setShowLocationPopup] = useState(false)

  // Search functionality states
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState([])
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [isSearching, setIsSearching] = useState(false)

  // Location states
  const [city, setCity] = useState("")
  const [pincode, setPincode] = useState("")
  const [locationLoading, setLocationLoading] = useState(false)
  const [locationError, setLocationError] = useState("")

  const navigate = useNavigate()
  const searchRef = useRef(null)
  const debounceRef = useRef(null)

  // API base URL - adjust according to your backend
  const API_BASE_URL = "https://dashboard.tailorix.in/api"
  const OPENCAGE_API_KEY = "c6f4c2bc597a4d1e985085e6a18e0a3e" // <-- Replace with your key

  // Search tailors function
  const searchTailors = async (query) => {
    if (!query.trim()) {
      setSearchResults([])
      setShowSearchResults(false)
      return
    }

    setIsSearching(true)
    try {
      const response = await fetch(`${API_BASE_URL}/customer/tailors/search?q=${encodeURIComponent(query)}&limit=5`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          // Add authorization header if user is logged in
          ...(localStorage.getItem("token") && {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          }),
        },
      })

      if (response.ok) {
        const data = await response.json()
        setSearchResults(data.data.tailors || [])
        setShowSearchResults(true)
      } else {
        console.error("Search failed:", response.statusText)
        setSearchResults([])
      }
    } catch (error) {
      console.error("Search error:", error)
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }

  // Debounced search
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    debounceRef.current = setTimeout(() => {
      searchTailors(searchQuery)
    }, 300) // 300ms delay

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [searchQuery])

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value)
  }

  // Handle search submit
  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      // If there's exactly one result and it matches the search query closely, go to profile
      if (searchResults.length === 1) {
        const tailor = searchResults[0]
        const tailorName = tailor.businessName || `${tailor.firstName} ${tailor.lastName}`
        if (tailorName.toLowerCase().includes(searchQuery.toLowerCase())) {
          navigate(`/profile/${tailor._id}`)
          setShowSearchResults(false)
          setSearchQuery("")
          return
        }
      }
      // Otherwise, navigate to search results page with query 
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
      setShowSearchResults(false)
    }
  }

  // Handle clicking on a search result
  const handleResultClick = (tailorId) => {
    navigate(`/profile/${tailorId}`)
    setShowSearchResults(false)
    setSearchQuery("")
  }

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchResults(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const handleTrackClick = () => {
    setShowTrack(!showTrack)
  }

  const handleCloseTrack = () => {
    setShowTrack(false)
  }

  const handleProfileClick = () => {
    setShowProfile(!showProfile)
  }

  const handleCloseProfile = () => {
    setShowProfile(false)
  }

  const handleFavouriteClick = () => {
    setShowFavourite(!showFavourite)
  }

  const handleCloseFavourite = () => {
    setShowFavourite(false)
  }

  const handleAskLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          localStorage.setItem("user_latitude", latitude)
          localStorage.setItem("user_longitude", longitude)
        },
        (error) => {
          // If denied, show city/pincode popup
          setShowLocationPopup(true)
        }
      )
    } else {
      setShowLocationPopup(true)
    }
  }

  const handleLocationSubmit = async (e) => {
    e.preventDefault()
    setLocationLoading(true)
    setLocationError("")
    try {
      const fullQuery = `${city.trim()} ${pincode.trim()}, India`
      console.log("Sending to OpenCage:", { city, pincode, fullQuery })
      const response = await fetch(
        `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(fullQuery)}&key=${OPENCAGE_API_KEY}&limit=1`
      )
      const data = await response.json()
      console.log("OpenCage response:", data)
      if (data && data.results && data.results.length > 0) {
        const { lat, lng } = data.results[0].geometry
        localStorage.setItem("user_latitude", lat)
        localStorage.setItem("user_longitude", lng)
        localStorage.setItem("user_city", city.trim()) // <-- Save city name
        window.location.reload();
        setShowLocationPopup(false)
        setCity("")
        setPincode("")
      } else {
        setLocationError("Location not found. Please check city and pincode.")
      }
    } catch (err) {
      setLocationError("Failed to fetch location. Try again.")
    } finally {
      setLocationLoading(false)
    }
  }

  return (
    <>
      <nav className="desktop-navbar">
        <div className="navbar-home">
          {/* Left - Logo */}
          <Link
            to="/"
            style={{
              textDecoration: "none",
              color: "inherit",
              display: "inline-block",
            }}
          >
            <div className="navbar-logo">
              <img src={logosign || "/placeholder.svg"} alt="logo-sign" />
              <h4>Tailorix</h4>
            </div>
          </Link>

          {/* Center - Search Bar */}
          <div className="top-searchbar" ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="search-form">
              <div className="search-box">
                <img src={searchIcon || "/placeholder.svg"} alt="search" />
                <input
                  type="text"
                  placeholder="Search for tailors, services, or locations"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onFocus={() => searchQuery && setShowSearchResults(true)}
                />
                {isSearching && (
                  <div className="search-loading">
                    <div className="spinner"></div>
                  </div>
                )}
              </div>
              <button type="submit" className="search-button">
                Search
              </button>
            </form>

            {/* Search Results Dropdown */}
            {showSearchResults && (
              <div className="search-results-dropdown">
                {searchResults.length > 0 ? (
                  <>
                    {searchResults.map((tailor) => (
                      <div
                        key={tailor._id}
                        className="search-result-item"
                        onClick={() => handleResultClick(tailor._id)}
                      >
                        <div className="result-avatar">
                          {tailor.profileImage ? (
                            <img src={tailor.profileImage || "/placeholder.svg"} alt={tailor.businessName} />
                          ) : (
                            <div className="avatar-placeholder">
                              {tailor.businessName?.charAt(0) || tailor.firstName?.charAt(0)}
                            </div>
                          )}
                        </div>
                        <div className="result-info">
                          <div className="result-name">
                            {tailor.businessName || `${tailor.firstName} ${tailor.lastName}`}
                          </div>
                          <div className="result-details">
                            <span className="result-location">
                              {tailor.businessAddress?.city}, {tailor.businessAddress?.state}
                            </span>
                            {tailor.rating?.average > 0 && (
                              <span className="result-rating">⭐ {tailor.rating.average.toFixed(1)}</span>
                            )}
                          </div>
                          {tailor.services?.length > 0 && (
                            <div className="result-services">
                              {tailor.services.slice(0, 2).map((service, index) => (
                                <span key={index} className="service-tag">
                                  {service.name}
                                </span>
                              ))}
                              {tailor.services.length > 2 && (
                                <span className="service-more">+{tailor.services.length - 2} more</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                    {/* {searchQuery && (
                      <div className="search-result-footer">
                        <button
                          onClick={() => navigate(`/search?q=${encodeURIComponent(searchQuery)}`)}
                          className="view-all-results"
                        >
                          View all results for "{searchQuery}"
                        </button>
                      </div>
                    )} */}
                  </>
                ) : (
                  <div className="no-results">
                    <div className="no-results-icon">🔍</div>
                    <div className="no-results-text">No tailors found for "{searchQuery}"</div>
                    <div className="no-results-suggestion">
                      Try searching for services like "shirt", "dress", or locations
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right - Buttons */}
          <div className="navbar-right">
            <Link
              to="/price"
              style={{
                textDecoration: "none",
                color: "inherit",
                display: "inline-block",
              }}
            >
              <div className="registor-button">
                <img src={tailor || "/placeholder.svg"} alt="tailor" />
                <h4>Register as a Tailor</h4>
              </div>
            </Link>
            <Link to="/contact">
              <div className="icon-headphone">
                <img src={headphone || "/placeholder.svg"} alt="headphone" />
              </div>
            </Link>
            <div className="icon-track" onClick={handleTrackClick}>
              <img src={track || "/placeholder.svg"} alt="track" />
            </div>
            <div className="icon-lovd" onClick={handleFavouriteClick}>
              <img src={lovd || "/placeholder.svg"} alt="favourite" />
            </div>
            <div className="icon-user" onClick={handleProfileClick}>
              <img src={user || "/placeholder.svg"} alt="user" />
            </div>
            <button
  className="ask-location-btn"
  onClick={handleAskLocation}
  title="Request location permission"
>
  <svg 
    className="location-icon-svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2"
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
</button>
          </div>
        </div>
      </nav>

      {/* Profile Popup */}
      {showProfile && <ProfilePopup onClose={handleCloseProfile} />}
      {showTrack && <TrackPopup onClose={handleCloseTrack} />}
      {showFavourite && <FavouritePopup onClose={handleCloseFavourite} />}

      {/* Location Popup */}
      {showLocationPopup && (
        <div className="location-popup-overlay">
          <div className="location-popup">
            <h3>Enter Your City & Pincode</h3>
            <form onSubmit={handleLocationSubmit}>
              <input
                type="text"
                placeholder="City Name"
                value={city}
                onChange={e => setCity(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Pincode"
                value={pincode}
                onChange={e => setPincode(e.target.value)}
                required
              />
              <button type="submit" disabled={locationLoading}>
                {locationLoading ? "Finding..." : "Submit"}
              </button>
            </form>
            {locationError && <div className="location-error">{locationError}</div>}
            <button onClick={() => setShowLocationPopup(false)} style={{ marginTop: 10 }}>Cancel</button>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
