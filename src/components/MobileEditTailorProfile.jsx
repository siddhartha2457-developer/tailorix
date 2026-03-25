"use client"
import { useState, useEffect } from "react"
import axios from "axios"
import "./MobileEditTailorProfileStyles.css" // New dedicated CSS file

const API_BASE_URL = "https://dashboard.tailorix.in/api"

const MobileEditTailorProfile = ({ onClose, onBack, tailorProfile, fetchTailorProfile }) => {
  const [formData, setFormData] = useState({
    businessName: "",
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    gender: "",
    tailorType: "",
    experience: "",
    businessAddress: {
      street: "",
      landmark: "",
      city: "",
      state: "",
      pincode: "",
    },
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (tailorProfile) {
      setFormData({
        businessName: tailorProfile.businessName || "",
        firstName: tailorProfile.firstName || "",
        lastName: tailorProfile.lastName || "",
        phone: tailorProfile.phone || "",
        email: tailorProfile.email || "",
        gender: tailorProfile.gender || "",
        tailorType: tailorProfile.tailorType || "",
        experience: tailorProfile.experience || "",
        businessAddress: {
          street: tailorProfile.businessAddress?.street || "",
          landmark: tailorProfile.businessAddress?.landmark || "",
          city: tailorProfile.businessAddress?.city || "",
          state: tailorProfile.businessAddress?.state || "",
          pincode: tailorProfile.businessAddress?.pincode || "",
        },
      })
    }
  }, [tailorProfile])

  // Use the same input handling approach as desktop version
  const handleInputChange = (field, value) => {
    if (field.includes(".")) {
      const [parent, child] = field.split(".")
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const token = localStorage.getItem("token")
      if (!token) {
        setError("Authentication token not found. Please log in.")
        setLoading(false)
        return
      }

      const response = await axios.put(`${API_BASE_URL}/auth/profile`, formData, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.data.success) {
        setSuccess(true)
        fetchTailorProfile() // Refresh parent profile data
        setTimeout(onBack, 1500) // Go back after a short delay
      } else {
        setError(response.data.message || "Failed to update profile.")
      }
    } catch (err) {
      console.error("Error updating tailor profile:", err)
      setError(err.response?.data?.message || "Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mobile-fullscreen-popup-etp">
      <div className="mobile-edit-header-etp">
        <button className="mobile-back-btn-etp" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15,18 9,12 15,6"></polyline>
          </svg>
        </button>
        <h1 className="mobile-edit-title-etp">Edit Profile</h1>
        <div className="mobile-header-spacer-etp"></div>
      </div>

      <div className="mobile-edit-content-etp">
        <form onSubmit={handleSubmit}>
          <div className="mobile-form-group-etp">
            <label htmlFor="businessName" className="mobile-form-label-etp">
              Enter Business Name
            </label>
            <input
              type="text"
              id="businessName"
              name="businessName"
              value={formData.businessName}
              onChange={(e) => handleInputChange("businessName", e.target.value)}
              className="mobile-form-input-etp"
              placeholder="Business Name"
            />
          </div>

          <div className="mobile-form-group-etp">
            <label className="mobile-form-label-etp">Enter Your name as per aadhar</label>
            <div className="mobile-button-group-etp">
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                className="mobile-form-input-etp"
                placeholder="First Name"
              />
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                className="mobile-form-input-etp"
                placeholder="Last Name"
              />
            </div>
          </div>

          <div className="mobile-form-group-etp">
            <label htmlFor="phone" className="mobile-form-label-etp">
              Enter Mobile Number
            </label>
            <div className="mobile-mobile-input-container-etp">
              <div className="mobile-country-code-etp">+91</div>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="mobile-mobile-input-etp"
                placeholder="Mobile Number"
              />
            </div>
          </div>

          <div className="mobile-form-group-etp">
            <label htmlFor="email" className="mobile-form-label-etp">
              Enter Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className="mobile-form-input-etp mobile-form-input-disabled-etp"
              placeholder="Email"
              disabled // Email usually not editable
            />
          </div>

          {/* Gender Selection */}
          <div className="mobile-form-group-etp">
            <label className="mobile-form-label-etp">Gender</label>
            <div className="mobile-button-group-etp">
              {["Male", "Female", "Other"].map((gender) => (
                <button
                  key={gender}
                  type="button"
                  className={`mobile-selection-btn-etp ${formData.gender === gender ? "active" : ""}`}
                  onClick={() => handleInputChange("gender", gender)}
                >
                  {gender}
                </button>
              ))}
            </div>
          </div>

          <div className="mobile-form-group-etp">
            <label htmlFor="tailorType" className="mobile-form-label-etp">
              Tailor Type
            </label>
            <select
              id="tailorType"
              name="tailorType"
              value={formData.tailorType}
              onChange={(e) => handleInputChange("tailorType", e.target.value)}
              className="mobile-form-select-etp"
            >
              <option value="">Select Tailor Type</option>
              <option value="Gents Tailor">Gents Tailor</option>
              <option value="Ladies Tailor">Ladies Tailor</option>
              <option value="Kids Tailor">Kids Tailor</option>
              <option value="Unisex Tailor">Unisex Tailor</option>
              <option value="Bridal Specialist">Bridal Specialist</option>
              <option value="Formal Wear Specialist">Formal Wear Specialist</option>
            </select>
          </div>

          <div className="mobile-form-group-etp">
            <label htmlFor="experience" className="mobile-form-label-etp">
              Experience (Years)
            </label>
            <input
              type="number"
              id="experience"
              name="experience"
              value={formData.experience}
              onChange={(e) => handleInputChange("experience", e.target.value)}
              className="mobile-form-input-etp"
              placeholder="Years of Experience"
              min="0"
            />
          </div>

          <div className="mobile-form-group-etp">
            <label htmlFor="address.street" className="mobile-form-label-etp">
              Street Address
            </label>
            <input
              type="text"
              id="address.street"
              name="address.street"
              value={formData.businessAddress.street}
              onChange={(e) => handleInputChange("businessAddress.street", e.target.value)}
              className="mobile-form-input-etp"
              placeholder="Street Address"
            />
          </div>

          <div className="mobile-form-group-etp">
            <label htmlFor="address.landmark" className="mobile-form-label-etp">
              Landmark (Optional)
            </label>
            <input
              type="text"
              id="address.landmark"
              name="address.landmark"
              value={formData.businessAddress.landmark}
              onChange={(e) => handleInputChange("businessAddress.landmark", e.target.value)}
              className="mobile-form-input-etp"
              placeholder="Landmark"
            />
          </div>

          <div className="mobile-form-group-etp">
            <label htmlFor="address.city" className="mobile-form-label-etp">
              City
            </label>
            <input
              type="text"
              id="address.city"
              name="address.city"
              value={formData.businessAddress.city}
              onChange={(e) => handleInputChange("businessAddress.city", e.target.value)}
              className="mobile-form-input-etp"
              placeholder="City"
            />
          </div>

          <div className="mobile-form-group-etp">
            <label htmlFor="address.state" className="mobile-form-label-etp">
              State
            </label>
            <input
              type="text"
              id="address.state"
              name="address.state"
              value={formData.businessAddress.state}
              onChange={(e) => handleInputChange("businessAddress.state", e.target.value)}
              className="mobile-form-input-etp"
              placeholder="State"
            />
          </div>

          <div className="mobile-form-group-etp">
            <label htmlFor="address.pincode" className="mobile-form-label-etp">
              Pincode
            </label>
            <input
              type="text"
              id="address.pincode"
              name="address.pincode"
              value={formData.businessAddress.pincode}
              onChange={(e) => handleInputChange("businessAddress.pincode", e.target.value)}
              className="mobile-form-input-etp"
              placeholder="Pincode"
            />
          </div>

          {error && (
            <p className="mobile-form-message-etp" style={{ color: "red" }}>
              {error}
            </p>
          )}
          {success && (
            <p className="mobile-form-message-etp" style={{ color: "green" }}>
              Profile updated successfully!
            </p>
          )}

          <button type="submit" className="mobile-submit-btn-etp" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  )
}

export default MobileEditTailorProfile
