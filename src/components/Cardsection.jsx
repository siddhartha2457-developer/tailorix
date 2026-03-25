"use client"

import { useState, useRef, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import "./Cardsection.css"
import cardimg1 from "../assets/imagess/card-img1.jpg"
import cardimg2 from "../assets/imagess/card-img2.jpg"
import cardimg3 from "../assets/imagess/card-img3.jpg"
import cardimg4 from "../assets/imagess/card-img4.jpg"
import cardimg5 from "../assets/imagess/card-img5.jpg"
import cardimg6 from "../assets/imagess/card-img6.jpg"
import star from "../assets/icons/star.png"
import filledHeart from "../assets/icons/heart-filled.png"
import outlineHeart from "../assets/icons/heart-outline.png"
import right from "../assets/icons/right.png"

const initialTailors2km = [
 
]

const initialTailors5km = [
 
]

// Helper function to get main image from work photos - EXACTLY like TailorProfile
const getMainImageFromWorkPhotos = (workPhotos, fallbackImg) => {
  console.log("workPhotos:", workPhotos)

  if (workPhotos && workPhotos.length > 0) {
    const photoPath = workPhotos[0]
    console.log("First work photo path:", photoPath)

    // Clean the path and construct URL - EXACTLY like TailorProfile
    const cleanPath = photoPath.replace(/^\/+/, "")
    const fullUrl = `https://dashboard.tailorix.in/${cleanPath}`
    console.log("Constructed URL:", fullUrl)

    return fullUrl
  }

  console.log("Using fallback image:", fallbackImg)
  return fallbackImg
}

// Helper function to check if tailor should show verification icon
const shouldShowVerificationIcon = (tailor) => {
  let subscription = ""

  if (typeof tailor.subscription === "string") {
    subscription = tailor.subscription.toLowerCase()
  } else if (typeof tailor.subscription === "object") {
    subscription =
      String(tailor.subscription.planName || tailor.subscription.plan || tailor.subscription.type || "").toLowerCase()
  }

  return subscription === "gold" || subscription === "silver"
}


const CardSlider = ({ tailors, toggleFav, sectionId }) => {
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const checkScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1)
    }
  }

  useEffect(() => {
    checkScrollButtons()
    const handleResize = () => checkScrollButtons()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [tailors])

  const scrollLeft = () => {
    if (scrollRef.current) {
      const cardWidth = 235 // card width + gap
      scrollRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" })
    }
  }

  const scrollRight = () => {
    if (scrollRef.current) {
      const cardWidth = 235 // card width + gap
      scrollRef.current.scrollBy({ left: cardWidth, behavior: "smooth" })
    }
  }

  return (
    <div className="card-slider-container">
      {canScrollLeft && (
        <button className="scroll-btn scroll-btn-left" onClick={scrollLeft}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15,18 9,12 15,6"></polyline>
          </svg>
        </button>
      )}
      <div className="cards-home" ref={scrollRef} onScroll={checkScrollButtons}>
        {tailors.map((tailor, idx) => (
          <Link
            to={`/profile/${tailor.id}`}
            key={tailor.id}
            style={{
              textDecoration: "none",
              color: "inherit",
              display: "block",
            }}
          >
            <div className="card-item">
              <div className="card-img">
                <img
                  src={tailor.cardimg || "/placeholder.svg"}
                  alt={tailor.name}
                  className="main-img"
                  crossOrigin="anonymous" // ADD THIS - same as TailorProfile
                  onLoad={(e) => console.log("Card image loaded successfully:", e.target.src)}
                  onError={(e) => {
                    console.error("Card image failed to load:", e.target.src)
                    console.log("Trying fallback image...")
                    // Fallback to default images
                    const fallbackImages = [cardimg1, cardimg2, cardimg3, cardimg4, cardimg5, cardimg6]
                    e.target.src = fallbackImages[idx % fallbackImages.length]
                  }}
                />
                <div
                  className="heart-icon"
                  onClick={(e) => {
                    e.preventDefault()
                    toggleFav(tailor.id, tailor.isFav)
                  }}
                >
                  <img src={tailor.isFav ? filledHeart : outlineHeart} alt="heart icon" />
                </div>
                {/* Show Favourite tag only for favorites */}
                {tailor.isFav && (
                  <div
                    className="favourite-tag"
                    style={{
                      position: "absolute",
                      fontFamily: "Inter",
                      top: 10,
                      left: 10,
                      background: "white",
                      borderRadius: "20px",
                      padding: "4px 13px 4px 13px",
                      fontWeight: 500,
                      fontSize: 16,
                      color: "#222",
                      display: "flex",
                      alignItems: "center",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                      zIndex: 2,
                    }}
                  >
                    Favourite
                  </div>
                )}
              </div>
              <div className="card-detail">
                <h4>
                  {tailor.name}
                  {/* Show verification icon only for gold and silver subscription holders */}
                  {shouldShowVerificationIcon(tailor) && (
                    <img src={right || "/placeholder.svg"} className="verified" alt="verified" />
                  )}
                </h4>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p>{tailor.price}</p>
                  <div className="rating">
                    <img src={star || "/placeholder.svg"} alt="rating" />
                    <span>{tailor.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      {canScrollRight && (
        <button className="scroll-btn scroll-btn-right" onClick={scrollRight}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9,6 15,12 9,18"></polyline>
          </svg>
        </button>
      )}
    </div>
  )
}

const Cardsection = () => {
  const [tailors2km, setTailors2km] = useState([])
  const [tailors5km, setTailors5km] = useState([])
  const [tailorsCity, setTailorsCity] = useState([])
  const [allTailors, setAllTailors] = useState([])
  const [newTailors, setNewTailors] = useState([])
  const [favoriteIds, setFavoriteIds] = useState(new Set())
  const navigate = useNavigate()
  const token = localStorage.getItem("token")
  const storedCity = localStorage.getItem("user_city") || "Panchkula" // <-- ADD THIS LINE

  useEffect(() => {
    const storedLat = localStorage.getItem("user_latitude")
    const storedLng = localStorage.getItem("user_longitude")
    console.log("Cardsection: storedLat", storedLat, "storedLng", storedLng)

    if (storedLat && storedLng) {
      fetchNearbyTailors2km(storedLat, storedLng)
      fetchNearbyTailors5km(storedLat, storedLng)
    } else if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude
          const lng = position.coords.longitude
          console.log("Cardsection: browser geolocation lat", lat, "lng", lng)
          fetchNearbyTailors2km(lat, lng)
          fetchNearbyTailors5km(lat, lng)
        },
        (error) => {
          console.warn("Cardsection: geolocation error", error)
          fetchNearbyTailors2km(25.415, 78.229)
          fetchNearbyTailors5km(25.415, 78.229)
        },
      )
    } else {
      fetchNearbyTailors2km(25.415, 78.229)
      fetchNearbyTailors5km(25.415, 78.229)
    }
    // Fetch city tailors using city from localStorage if available
    const storedCity = localStorage.getItem("user_city") || "Panchkula"
    console.log("Cardsection: storedCity", storedCity)
    fetchCityTailors(storedCity)
    fetchAllTailors()
    fetchNewTailors()
  }, [])

  useEffect(() => {
    if (token) {
      fetchFavorites()
    }
  }, [token])

  useEffect(() => {
    // Re-map all lists to update isFav when favoriteIds changes
    const updateFavStatus = (tailors) => tailors.map((t) => ({ ...t, isFav: favoriteIds.has(t.id) }))

    setTailors2km((prev) => updateFavStatus(prev))
    setTailors5km((prev) => updateFavStatus(prev))
    setTailorsCity((prev) => updateFavStatus(prev))
    setAllTailors((prev) => updateFavStatus(prev))
    setNewTailors((prev) => updateFavStatus(prev))

    console.log("Updated isFav status for all tailors based on favoriteIds:", favoriteIds)
  }, [favoriteIds])

  const fetchNearbyTailors2km = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://dashboard.tailorix.in/api/customer/tailors/nearby?lat=${lat}&lng=${lng}&radiusInKm=1`,
      )
      const data = await res.json()
      if (data.success && data.data && data.data.tailors) {
        setTailors2km(
          data.data.tailors.slice(0, 10).map((t, idx) => ({
            id: t._id,
            name: `${t.firstName} ${t.lastName}`,
            price: t.services && t.services.length ? `₹${t.services[0].price}` : "N/A",
            rating: t.rating?.average || 0,
            isFav: favoriteIds.has(t._id), // <-- use favoriteIds here
            cardimg: getMainImageFromWorkPhotos(t.workPhotos, cardimg1), // Use work photos
            isVerified: t.isVerified,
            subscription: t.subscription || t.subscriptionPlan || t.subscriptionType || "basic", // Add subscription field from API
          })),
        )
      }
    } catch (err) {
      console.error("Failed to fetch tailors (500m):", err)
    }
  }

  const fetchNearbyTailors5km = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://dashboard.tailorix.in/api/customer/tailors/nearby?lat=${lat}&lng=${lng}&radiusInKm=4`,
      )
      const data = await res.json()
      if (data.success && data.data && data.data.tailors) {
        setTailors5km(
          data.data.tailors.slice(0, 10).map((t, idx) => ({
            id: t._id,
            name: `${t.firstName} ${t.lastName}`,
            price: t.services && t.services.length ? `₹${t.services[0].price}` : "N/A",
            rating: t.rating?.average || 0,
            isFav: favoriteIds.has(t._id),
            cardimg: getMainImageFromWorkPhotos(t.workPhotos, cardimg2), // Use work photos
            isVerified: t.isVerified,
            subscription: t.subscription || t.subscriptionPlan || t.subscriptionType || "basic", // Add subscription field from API
          })),
        )
      }
    } catch (err) {
      console.error("Failed to fetch tailors (5km):", err)
    }
  }

  const fetchCityTailors = async (city = "Panchkula") => {
    try {
      console.log("fetchCityTailors: fetching for city", city)
      const res = await fetch(
        `https://dashboard.tailorix.in/api/customer/tailors/nearby?city=${encodeURIComponent(city)}`,
      )
      console.log("fetchCityTailors: response status", res.status)
      const data = await res.json()
      console.log("fetchCityTailors: response data", data)
      if (data.success && data.data && data.data.tailors) {
        setTailorsCity(
          data.data.tailors.slice(0, 10).map((t, idx) => ({
            id: t._id,
            name: `${t.firstName} ${t.lastName}`,
            price: t.services && t.services.length ? `₹${t.services[0].price}` : "N/A",
            rating: t.rating?.average ,
            isFav: favoriteIds.has(t._id),
            cardimg: getMainImageFromWorkPhotos(t.workPhotos, cardimg3),
            isVerified: t.isVerified,
            subscription: t.subscription || t.subscriptionPlan || t.subscriptionType || "basic",
          })),
        )
        console.log("fetchCityTailors: tailors set", data.data.tailors)
      } else {
        console.warn("fetchCityTailors: no tailors found for city", city)
      }
    } catch (err) {
      console.error("Failed to fetch city tailors:", err)
    }
  }

  const fetchAllTailors = async () => {
    try {
      const res = await fetch("https://dashboard.tailorix.in/api/tailors")
      const data = await res.json()
      // FIX: Use data.data.tailors instead of data.data
      if (data.success && data.data && data.data.tailors) {
        setAllTailors(
          data.data.tailors.slice(0, 10).map((t, idx) => ({
            id: t._id,
            name: `${t.firstName} ${t.lastName}`,
            price: t.services && t.services.length ? `₹${t.services[0].price}` : "N/A",
            rating: t.rating?.average || 0,
            isFav: favoriteIds.has(t._id),
            cardimg: getMainImageFromWorkPhotos(t.workPhotos, cardimg4), // Use work photos
            isVerified: t.isVerified,
            subscription: t.subscription || t.subscriptionPlan || t.subscriptionType || "basic", // Add subscription field from API
          })),
        )
      }
    } catch (err) {
      console.error("Failed to fetch all tailors:", err)
    }
  }

  const fetchNewTailors = async () => {
    try {
      const res = await fetch("https://dashboard.tailorix.in/api/tailors/new")
      const data = await res.json()
      // FIX: Use data.data.tailors instead of data.data
      if (data.success && data.data && data.data.tailors) {
        setNewTailors(
          data.data.tailors.slice(0, 10).map((t, idx) => ({
            id: t._id,
            name: `${t.firstName} ${t.lastName}`,
            price: t.services && t.services.length ? `₹${t.services[0].price}` : "N/A",
            rating: t.rating?.average || 0,
            isFav: favoriteIds.has(t._id),
            cardimg: getMainImageFromWorkPhotos(t.workPhotos, cardimg5), // Use work photos
            isVerified: t.isVerified,
            subscription: t.subscription || t.subscriptionPlan || t.subscriptionType || "basic", // Add subscription field from API
          })),
        )
      }
    } catch (err) {
      console.error("Failed to fetch new tailors:", err)
    }
  }

  const fetchFavorites = async () => {
    try {
      const res = await fetch("https://dashboard.tailorix.in/api/favorites", {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (data.success && data.data && Array.isArray(data.data.favorites)) {
        // Extract tailor IDs from favorites response
        const favoriteIds = data.data.favorites.map((fav) => fav.tailorId._id || fav.tailorId || fav._id)
        setFavoriteIds(new Set(favoriteIds))
        console.log("Favorite IDs loaded:", favoriteIds)
      }
    } catch (err) {
      console.error("Failed to fetch favorites:", err)
    }
  }

  const handleFavToggle = async (tailorId, isFav, section) => {
    try {
      if (!token) {
        alert("Please login to use favorites.")
        return
      }
      if (!isFav) {
        // Add to favorites
        const res = await fetch("https://dashboard.tailorix.in/api/favorites/add", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ tailorId }),
        })
        const data = await res.json()
        if (!data.success) alert(data.message || "Failed to add favorite")
      } else {
        // Remove from favorites
        const res = await fetch(`https://dashboard.tailorix.in/api/favorites/remove/${tailorId}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        const data = await res.json()
        if (!data.success) alert(data.message || "Failed to remove favorite")
      }
      // Update UI
      updateFavState(tailorId, section)
    } catch (err) {
      alert("Network error")
    }
  }

  const updateFavState = (tailorId, section) => {
    const update = (arrSetter) =>
      arrSetter((prev) => prev.map((t) => (t.id === tailorId ? { ...t, isFav: !t.isFav } : t)))
    if (section === "2km") update(setTailors2km)
    else if (section === "5km") update(setTailors5km)
    else if (section === "city") update(setTailorsCity)
    else if (section === "all") update(setAllTailors)
    else if (section === "new") update(setNewTailors)
  }

  const toggleFav2km = (id) => {
    setTailors2km((prevTailors) =>
      prevTailors.map((tailor) => (tailor.id === id ? { ...tailor, isFav: !tailor.isFav } : tailor)),
    )
  }

  const toggleFav5km = (id) => {
    setTailors5km((prevTailors) =>
      prevTailors.map((tailor) => (tailor.id === id ? { ...tailor, isFav: !tailor.isFav } : tailor)),
    )
  }

  const toggleFavCity = (id) => {
    setTailorsCity((prevTailors) =>
      prevTailors.map((tailor) => (tailor.id === id ? { ...tailor, isFav: !tailor.isFav } : tailor)),
    )
  }

  return (
    <div className="cards-section">
      {tailors2km.length > 0 && (
        <div className="card-heading" style={{ position: "relative" }}>
          <h2>
            Best Tailor under <span>500m</span>
          </h2>
          <p>(with pick and drop service)</p>
          <button
            className="top-right-view-more-btn"
            onClick={() => navigate("/detail?section=500m")}
            aria-label="View more tailors under 500m"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E21960" strokeWidth="2">
              <polyline points="9,6 15,12 9,18"></polyline>
            </svg>
          </button>
        </div>
      )}
      {tailors2km.length > 0 && (
        <CardSlider tailors={tailors2km} toggleFav={(id, isFav) => handleFavToggle(id, isFav, "2km")} sectionId="2km" />
      )}

      {tailors5km.length > 0 && (
        <div className="card-heading" style={{ position: "relative" }}>
          <h2>
            Best Tailors under <span>1km</span>
          </h2>
          <p>(with pick and drop service)</p>
          <button
            className="top-right-view-more-btn"
            onClick={() => navigate("/detail?section=1km")}
            aria-label="View more tailors under 1km"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E21960" strokeWidth="2">
              <polyline points="9,6 15,12 9,18"></polyline>
            </svg>
          </button>
        </div>
      )}
      {tailors5km.length > 0 && (
        <CardSlider tailors={tailors5km} toggleFav={(id, isFav) => handleFavToggle(id, isFav, "5km")} sectionId="5km" />
      )}

      <div className="card-heading" style={{ position: "relative" }}>
        <h2>
          All Tailors in <span>{storedCity}</span>
        </h2>
        <p>(city-wide tailors)</p>
        <button
          className="top-right-view-more-btn"
          onClick={() => navigate("/detail?section=city")}
          aria-label="View more tailors in city"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E21960" strokeWidth="2">
            <polyline points="9,6 15,12 9,18"></polyline>
          </svg>
        </button>
      </div>
      <CardSlider
        tailors={tailorsCity}
        toggleFav={(id, isFav) => handleFavToggle(id, isFav, "city")}
        sectionId="city"
      />

      <div className="card-heading" style={{ position: "relative" }}>
        <h2>All Tailors</h2>
        <p>(Explore all available tailors)</p>
        <button
          className="top-right-view-more-btn"
          onClick={() => navigate("/detail?section=all")}
          aria-label="View all tailors"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E21960" strokeWidth="2">
            <polyline points="9,6 15,12 9,18"></polyline>
          </svg>
        </button>
      </div>
      <CardSlider tailors={allTailors} toggleFav={(id, isFav) => handleFavToggle(id, isFav, "all")} sectionId="all" />

      <div className="card-heading" style={{ position: "relative" }}>
        <h2>New Tailors</h2>
        <p>(Recently added tailors)</p>
        <button
          className="top-right-view-more-btn"
          onClick={() => navigate("/detail?section=new")}
          aria-label="View new tailors"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E21960" strokeWidth="2">
            <polyline points="9,6 15,12 9,18"></polyline>
          </svg>
        </button>
      </div>
      <CardSlider tailors={newTailors} toggleFav={(id, isFav) => handleFavToggle(id, isFav, "new")} sectionId="new" />
    </div>
  )
}

export default Cardsection
