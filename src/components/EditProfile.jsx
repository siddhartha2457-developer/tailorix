"use client"

import { useState, useEffect } from "react"
import axios from "axios" // Import axios for API calls
import "./EditProfile.css"

const EditProfile = ({ onClose, onBack, userProfile, fetchUserProfile }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "", // Email will be read-only
    gender: "",
    bodyType: "",
    address: {
      street: "",
      landmark: "",
      city: "",
      state: "",
      pincode: "",
    },
  })

  const [editableFields, setEditableFields] = useState({
    firstName: true, // Changed from false to true
    lastName: true, // Changed from false to true
    phone: true, // Changed from false to true
    // email is intentionally not editable via this toggle
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    if (userProfile) {
      setFormData({
        firstName: userProfile.firstName || "",
        lastName: userProfile.lastName || "",
        phone: userProfile.phone || "",
        email: userProfile.email || "",
        gender: userProfile.gender || "",
        bodyType: userProfile.bodyType || "",
        address: {
          street: userProfile.address?.street || "",
          landmark: userProfile.address?.landmark || "",
          city: userProfile.address?.city || "",
          state: userProfile.address?.state || "",
          pincode: userProfile.address?.pincode || "",
        },
      })
    }
  }, [userProfile])

  const handleInputChange = (field, value) => {
    if (field.startsWith("address.")) {
      const addressField = field.split(".")[1]
      setFormData((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [addressField]: value,
        },
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }))
    }
  }

  const toggleEdit = (field) => {
    setEditableFields((prev) => ({
      ...prev,
      [field]: !prev[field],
    }))
  }

  const handleSubmit = async () => {
    setLoading(true)
    setMessage("")
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        setMessage("Authentication token not found. Please log in.")
        setLoading(false)
        return
      }

      const updatePayload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        gender: formData.gender,
        bodyType: formData.bodyType,
        address: formData.address,
      }

      const res = await axios.put("https://dashboard.tailorix.in/api/auth/profile", updatePayload, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (res.data.success) {
        setMessage("Profile updated successfully!")
        if (fetchUserProfile) {
          await fetchUserProfile() // Re-fetch profile data in parent
        }
        setTimeout(() => {
          onBack() // Go back to profile after successful submit
        }, 1500) // Give time to read success message
      } else {
        setMessage(res.data.message || "Failed to update profile.")
      }
    } catch (err) {
      console.error("Error updating profile:", err)
      setMessage(err.response?.data?.message || "Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="profile-popup-overlay" onClick={onClose}>
      <div className="edit-profile-popup" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="edit-profile-header">
          <h2>Edit Profile</h2>
        </div>

        <div className="edit-profile-content">
          {message && <div className="form-message">{message}</div>}

          {/* First Name */}
          <div className="form-group">
            <label className="form-label">First Name</label>
            <div className="input-with-icon">
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                className="form-input-ed"
                readOnly={!editableFields.firstName}
              />
              <button className="input-edit-icon" onClick={() => toggleEdit("firstName")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Last Name */}
          <div className="form-group">
            <label className="form-label">Last Name</label>
            <div className="input-with-icon">
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                className="form-input-ed"
                readOnly={!editableFields.lastName}
              />
              <button className="input-edit-icon" onClick={() => toggleEdit("lastName")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Number */}
          <div className="form-group">
            <label className="form-label">Mobile Number</label>
            <div className="input-with-icon mobile-input2-container">
              <div className="country-code">+91</div>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="form-input-ed mobile-input2"
                maxLength="10"
                readOnly={!editableFields.phone}
              />
              <button className="input-edit-icon" onClick={() => toggleEdit("phone")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Email (Read-only) */}
          <div className="form-group">
            <label className="form-label">Email</label>
            <div className="input-with-icon">
              <input
                type="email"
                value={formData.email}
                className="form-input-ed"
                readOnly // Email is read-only
              />
              {/* No edit button for email */}
            </div>
          </div>

          {/* Gender Selection */}
          <div className="form-group">
            <label className="form-label">Gender</label>
            <div className="button-group">
              {["Male", "Female", "Other"].map((gender) => (
                <button
                  key={gender}
                  className={`selection-btn ${formData.gender === gender ? "active" : ""}`}
                  onClick={() => handleInputChange("gender", gender)}
                >
                  {gender}
                </button>
              ))}
            </div>
          </div>

          {/* Body Type Selection */}
          <div className="form-group">
            <label className="form-label">Body Type</label>
            <div className="button-group">
              {["Skinny", "Fat", "Healthy"].map((type) => (
                <button
                  key={type}
                  className={`selection-btn ${formData.bodyType === type ? "active" : ""}`}
                  onClick={() => handleInputChange("bodyType", type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Address Fields */}
          <div className="form-group">
            <label className="form-label">Address Details</label>
            <input
              type="text"
              name="street"
              placeholder="Street name and house number"
              value={formData.address.street}
              onChange={(e) => handleInputChange("address.street", e.target.value)}
              className="form-input-ed address-input"
            />
            <input
              type="text"
              name="landmark"
              placeholder="Landmark (Optional)"
              value={formData.address.landmark}
              onChange={(e) => handleInputChange("address.landmark", e.target.value)}
              className="form-input-ed address-input"
            />
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.address.city}
              onChange={(e) => handleInputChange("address.city", e.target.value)}
              className="form-input-ed address-input"
            />
            <input
              type="text"
              name="state"
              placeholder="State"
              value={formData.address.state}
              onChange={(e) => handleInputChange("address.state", e.target.value)}
              className="form-input-ed address-input"
            />
            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={formData.address.pincode}
              onChange={(e) => handleInputChange("address.pincode", e.target.value)}
              className="form-input-ed address-input"
            />
          </div>

          {/* Submit Button */}
          <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default EditProfile
