"use client"
import { useState, useEffect } from "react"
import axios from "axios"
import "./MobileProfileEditForms.css" // Using the consolidated CSS file

const API_BASE_URL = "https://dashboard.tailorix.in/api"

const MobileEditPriceDetails = ({ onClose, onBack, tailorProfile, fetchTailorProfile }) => {
  const [services, setServices] = useState([{ name: "", price: "" }])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState("")

  // Popular service suggestions
  const popularServices = [
    "Shirt Stitching",
    "Pant Stitching",
    "Suit Stitching",
    "Dress Stitching",
    "Blouse Stitching",
    "Alteration",
    "Repair Work",
    "Custom Design",
  ]

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      if (!token) {
        setMessage("Authentication token not found. Please log in.")
        setLoading(false)
        return
      }

      const response = await axios.get(`${API_BASE_URL}/tailor/services`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.data.success && response.data.data.services && response.data.data.services.length > 0) {
        setServices(response.data.data.services.map((s) => ({ name: s.name, price: s.price })))
      } else {
        setServices([{ name: "", price: "" }]) // Start with an empty service if none exist
      }
    } catch (error) {
      console.error("Error fetching services:", error)
      setMessage(error.response?.data?.message || "Failed to load services.")
      setServices([{ name: "", price: "" }]) // Fallback to empty service on error
    } finally {
      setLoading(false)
    }
  }

  const handleServiceChange = (index, field, value) => {
    const newServices = [...services]
    newServices[index][field] = value
    setServices(newServices)
  }

  const addService = () => {
    setServices([...services, { name: "", price: "" }])
  }

  const removeService = (index) => {
    if (services.length > 1) {
      const newServices = services.filter((_, i) => i !== index)
      setServices(newServices)
    } else {
      setMessage("You must have at least one service.")
    }
  }

  const addPopularService = (serviceName) => {
    const exists = services.some((s) => s.name.toLowerCase() === serviceName.toLowerCase())
    if (!exists) {
      setServices([...services, { name: serviceName, price: "" }])
    } else {
      setMessage(`"${serviceName}" is already added.`)
    }
  }

  const handleSubmit = async () => {
    setSaving(true)
    setMessage("")
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        setMessage("Authentication token not found. Please log in.")
        setSaving(false)
        return
      }

      // Filter out empty services and ensure price is a number
      const validServices = services
        .filter((s) => s.name.trim() && s.price !== "")
        .map((s) => ({ ...s, price: Number(s.price) }))

      if (validServices.length === 0) {
        setMessage("Please add at least one service with a name and price.")
        setSaving(false)
        return
      }

      const response = await axios.put(
        `${API_BASE_URL}/auth/profile`,
        { services: validServices },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      )

      if (response.data.success) {
        setMessage("Services updated successfully!")
        if (fetchTailorProfile) {
          fetchTailorProfile() // Re-fetch profile in parent to update displayed info
        }
        setTimeout(() => {
          onBack() // Go back after success message
        }, 1500)
      } else {
        setMessage(response.data.message || "Failed to update services.")
      }
    } catch (error) {
      console.error("Error updating services:", error)
      setMessage(error.response?.data?.message || "Network error. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="mobile-fullscreen-popup">
        <div className="mobile-edit-header">
          <h1 className="mobile-edit-title">Price Details</h1>
        </div>
        <div className="mobile-loading-container">
          <div className="mobile-loading-spinner"></div>
          <p>Loading services...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="mobile-fullscreen-popup">
      {/* Header with Back Button */}
      <div className="mobile-edit-header">
        <button className="mobile-back-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15,18 9,12 15,6"></polyline>
          </svg>
        </button>
        <h1 className="mobile-edit-title">Price Details</h1>
        <div className="mobile-header-spacer"></div>
      </div>

      {/* Form Content */}
      <div className="mobile-edit-content">
        {message && (
          <div className="mobile-form-message" style={{ color: message.includes("success") ? "green" : "red" }}>
            {message}
          </div>
        )}

        {/* Popular Services */}
        <div className="mobile-form-group">
          <label className="mobile-form-label">Quick Add Popular Services</label>
          <div className="mobile-popular-services-grid">
            {popularServices.map((service, index) => (
              <button
                key={index}
                type="button"
                className="mobile-popular-service-btn"
                onClick={() => addPopularService(service)}
              >
                + {service}
              </button>
            ))}
          </div>
        </div>

        {/* Services List */}
        <div className="mobile-form-group">
          <label className="mobile-form-label">Your Services & Prices</label>
          {services.map((service, index) => (
            <div key={index} className="mobile-service-row">
              <div className="mobile-service-inputs">
                <input
                  type="text"
                  value={service.name}
                  onChange={(e) => handleServiceChange(index, "name", e.target.value)}
                  className="mobile-form-input-mb mobile-service-name-input"
                  placeholder="Service Name"
                />
                <div className="mobile-price-input-container">
                  <span className="mobile-currency-symbol">₹</span>
                  <input
                    type="number"
                    value={service.price}
                    onChange={(e) => handleServiceChange(index, "price", e.target.value)}
                    className="mobile-form-input-mb mobile-price-input"
                    placeholder="Price"
                    min="0"
                  />
                </div>
              </div>
              <button type="button" className="mobile-remove-service-btn" onClick={() => removeService(index)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          ))}

          <button type="button" className="mobile-add-service-btn" onClick={addService}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add Another Service
          </button>
        </div>

        {/* Submit Button */}
        <button className="mobile-submit-btn" onClick={handleSubmit} disabled={saving}>
          {saving ? "Saving..." : "Save Services"}
        </button>
      </div>
    </div>
  )
}

export default MobileEditPriceDetails
