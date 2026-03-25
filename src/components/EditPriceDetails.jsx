"use client"
import { useState, useEffect } from "react"
import "./EditTailorProfile.css"

const EditPriceDetails = ({ onClose, onBack }) => {
  const [services, setServices] = useState([{ name: "", price: "" }])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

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
      const response = await fetch("https://dashboard.tailorix.in/api/tailor/services", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        if (data.data.services && data.data.services.length > 0) {
          setServices(data.data.services.map((s) => ({ name: s.name, price: s.price })))
        }
      }
    } catch (error) {
      console.error("Error fetching services:", error)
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
    }
  }

  const addPopularService = (serviceName) => {
    const exists = services.some((s) => s.name.toLowerCase() === serviceName.toLowerCase())
    if (!exists) {
      setServices([...services, { name: serviceName, price: "" }])
    }
  }

  const handleSubmit = async () => {
    try {
      setSaving(true)
      const token = localStorage.getItem("token")

      // Filter out empty services
      const validServices = services.filter((s) => s.name.trim() && s.price)

      const response = await fetch("https://dashboard.tailorix.in/api/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ services: validServices }),
      })

      if (!response.ok) {
        throw new Error("Failed to update services")
      }

      alert("Services updated successfully!")
      onClose()
    } catch (error) {
      console.error("Error updating services:", error)
      alert("Failed to update services. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="profile-popup-overlay" onClick={onClose}>
        <div className="profile-popup-exact" onClick={(e) => e.stopPropagation()}>
          <div className="profile-popup-header">
            <button className="back-btn-edit" onClick={onBack}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15,18 9,12 15,6"></polyline>
              </svg>
            </button>
            <h2>Price Details</h2>
          </div>
          <div className="loading-container" style={{ padding: "40px", textAlign: "center" }}>
            <div className="loading-spinner"></div>
            <p>Loading services...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-popup-overlay" onClick={onClose}>
      <div className="profile-popup-exact edit-profile-popup" onClick={(e) => e.stopPropagation()}>
        {/* Header with Back Button */}
        <div className="profile-popup-header">
          <button className="back-btn-edit" onClick={onBack}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6"></polyline>
            </svg>
          </button>
          <h2>Price Details</h2>
        </div>

        {/* Form Content */}
        <div className="edit-form-content">
          {/* Popular Services */}
          <div className="form-group">
            <label className="form-label">Quick Add Popular Services</label>
            <div className="popular-services-grid">
              {popularServices.map((service, index) => (
                <button
                  key={index}
                  type="button"
                  className="popular-service-btn"
                  onClick={() => addPopularService(service)}
                >
                  + {service}
                </button>
              ))}
            </div>
          </div>

          {/* Services List */}
          <div className="form-group">
            <label className="form-label">Your Services & Prices</label>
            {services.map((service, index) => (
              <div key={index} className="service-row">
                <div className="service-inputs">
                  <input
                    type="text"
                    value={service.name}
                    onChange={(e) => handleServiceChange(index, "name", e.target.value)}
                    className="form-input-edit service-name-input"
                    placeholder="Service Name"
                  />
                  <div className="price-input-container">
                    <span className="currency-symbol">₹</span>
                    <input
                      type="number"
                      value={service.price}
                      onChange={(e) => handleServiceChange(index, "price", e.target.value)}
                      className="form-input-edit price-input"
                      placeholder="Price"
                      min="0"
                    />
                  </div>
                </div>
                {services.length > 1 && (
                  <button type="button" className="remove-service-btn" onClick={() => removeService(index)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                )}
              </div>
            ))}

            <button type="button" className="add-service-btn" onClick={addService}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Another Service
            </button>
          </div>

          {/* Submit Button */}
          <button className="submit-btn-edit" onClick={handleSubmit} disabled={saving}>
            {saving ? "Saving..." : "Save Services"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default EditPriceDetails
