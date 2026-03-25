"use client"
import { useState, useEffect } from "react"
import "./EditTailorProfile.css"

const EditTailorProfile = ({ onClose, onBack }) => {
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
      city: "",
      state: "",
      pincode: "",
      landmark: "",
    },
  })

  const [uploadedFiles, setUploadedFiles] = useState({
    aadhaarFront: null,
    aadhaarBack: null,
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [agreeToTC, setAgreeToTC] = useState(false)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      const response = await fetch("https://dashboard.tailorix.in/api/auth/profile", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        const profile = data.data.user
        setFormData({
          businessName: profile.businessName || "",
          firstName: profile.firstName || "",
          lastName: profile.lastName || "",
          phone: profile.phone || "",
          email: profile.email || "",
          gender: profile.gender || "",
          tailorType: profile.tailorType || "",
          experience: profile.experience || "",
          businessAddress: {
            street: profile.businessAddress?.street || "",
            city: profile.businessAddress?.city || "",
            state: profile.businessAddress?.state || "",
            pincode: profile.businessAddress?.pincode || "",
            landmark: profile.businessAddress?.landmark || "",
          },
        })
      }
    } catch (error) {
      console.error("Error fetching profile:", error)
    } finally {
      setLoading(false)
    }
  }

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

  const handleFileUpload = (type, files) => {
    if (files && files.length > 0) {
      setUploadedFiles((prev) => ({
        ...prev,
        [type]: files[0],
      }))
    }
  }

  const handleSubmit = async () => {
    if (!agreeToTC) {
      alert("Please agree to Terms & Conditions")
      return
    }

    try {
      setSaving(true)
      const token = localStorage.getItem("token")

      // Update profile data
      const profileResponse = await fetch("https://dashboard.tailorix.in/api/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      })

      if (!profileResponse.ok) {
        throw new Error("Failed to update profile")
      }

      // Upload documents if provided
      if (uploadedFiles.aadhaarFront || uploadedFiles.aadhaarBack) {
        const formDataUpload = new FormData()
        formDataUpload.append("email", formData.email)

        if (uploadedFiles.aadhaarFront) {
          formDataUpload.append("aadhaarFront", uploadedFiles.aadhaarFront)
        }
        if (uploadedFiles.aadhaarBack) {
          formDataUpload.append("aadhaarBack", uploadedFiles.aadhaarBack)
        }

        const uploadResponse = await fetch("https://dashboard.tailorix.in//api/auth/upload-documents", {
          method: "POST",
          body: formDataUpload,
        })

        if (!uploadResponse.ok) {
          console.warn("Document upload failed, but profile was updated")
        }
      }

      alert("Profile updated successfully!")
      onClose()
    } catch (error) {
      console.error("Error updating profile:", error)
      alert("Failed to update profile. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="profile-popup-overlay" onClick={onClose}>
        <div className="profile-popup-exact" onClick={(e) => e.stopPropagation()}>
          <div className="profile-popup-header">
            <h2>Edit Profile</h2>
          </div>
          <div className="loading-container" style={{ padding: "40px", textAlign: "center" }}>
            <div className="loading-spinner"></div>
            <p>Loading profile...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-popup-overlay" onClick={onClose}>
      <div className="profile-popup-exact edit-profile-popup" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="profile-popup-header">
          <h2>Edit Profile</h2>
        </div>

        {/* Form Content */}
        <div className="edit-form-content">
          {/* Business Name */}
          <div className="form-group">
            <label className="form-label">Enter Business Name</label>
            <div className="input-with-icon">
              <input
                type="text"
                value={formData.businessName}
                onChange={(e) => handleInputChange("businessName", e.target.value)}
                className="form-input-edit"
                placeholder="Business Name"
              />
              <div className="input-edit-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Name */}
          <div className="form-group">
            <label className="form-label">Enter Your name as per aadhar</label>
            <div className="name-row">
              <div className="input-with-icon">
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  className="form-input-edit"
                  placeholder="First Name"
                />
                <div className="input-edit-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </div>
              </div>
              <div className="input-with-icon">
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  className="form-input-edit"
                  placeholder="Last Name"
                />
                <div className="input-edit-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Number */}
          <div className="form-group">
            <label className="form-label">Enter Mobile Number</label>
            <div className="phone-input-container-edit">
              <div className="country-code-edit">+91</div>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="form-input-edit phone-input-edit"
                placeholder="Mobile Number"
              />
              <div className="input-edit-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">Enter Email</label>
            <div className="input-with-icon">
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="form-input-edit"
                placeholder="Email"
                disabled
              />
              <div className="input-edit-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Gender */}
          <div className="form-group">
            <label className="form-label">Gender</label>
            <div className="gender-buttons">
              {["Male", "Female", "Other"].map((gender) => (
                <button
                  key={gender}
                  type="button"
                  className={`gender-btn ${formData.gender === gender ? "active" : ""}`}
                  onClick={() => handleInputChange("gender", gender)}
                >
                  {gender}
                </button>
              ))}
            </div>
          </div>

          {/* Tailor Type */}
          <div className="form-group">
            <label className="form-label">Tailor Type</label>
            <select
              value={formData.tailorType}
              onChange={(e) => handleInputChange("tailorType", e.target.value)}
              className="form-input-edit"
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

          {/* Experience */}
          <div className="form-group">
            <label className="form-label">Experience (Years)</label>
            <input
              type="number"
              value={formData.experience}
              onChange={(e) => handleInputChange("experience", e.target.value)}
              className="form-input-edit"
              placeholder="Years of Experience"
              min="0"
            />
          </div>

          {/* Address Fields */}
          <div className="form-group">
            <label className="form-label">Street Address</label>
            <input
              type="text"
              value={formData.businessAddress.street}
              onChange={(e) => handleInputChange("businessAddress.street", e.target.value)}
              className="form-input-edit"
              placeholder="Street Address"
            />
          </div>

          <div className="form-group">
            <label className="form-label">City</label>
            <input
              type="text"
              value={formData.businessAddress.city}
              onChange={(e) => handleInputChange("businessAddress.city", e.target.value)}
              className="form-input-edit"
              placeholder="City"
            />
          </div>

          <div className="form-group">
            <label className="form-label">State</label>
            <input
              type="text"
              value={formData.businessAddress.state}
              onChange={(e) => handleInputChange("businessAddress.state", e.target.value)}
              className="form-input-edit"
              placeholder="State"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Pincode</label>
            <input
              type="text"
              value={formData.businessAddress.pincode}
              onChange={(e) => handleInputChange("businessAddress.pincode", e.target.value)}
              className="form-input-edit"
              placeholder="Pincode"
            />
          </div>

          {/* Upload Aadhar Section */}
          <div className="upload-section">
            <div className="upload-row-edit">
              <div className="upload-group-edit">
                <p className="upload-label-edit">Upload Aadhar</p>
                <p className="upload-sublabel">Front</p>
                <div className="upload-box-edit" onClick={() => document.getElementById("aadhaar-front-edit").click()}>
                  {uploadedFiles.aadhaarFront ? (
                    <div className="file-selected">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20,6 9,17 4,12" />
                      </svg>
                    </div>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  )}
                  <input
                    id="aadhaar-front-edit"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload("aadhaarFront", e.target.files)}
                    style={{ display: "none" }}
                  />
                </div>
                {uploadedFiles.aadhaarFront && <p className="file-name-edit">{uploadedFiles.aadhaarFront.name}</p>}
              </div>

              <div className="upload-group-edit">
                <p className="upload-label-edit">Upload Aadhar</p>
                <p className="upload-sublabel">Back</p>
                <div className="upload-box-edit" onClick={() => document.getElementById("aadhaar-back-edit").click()}>
                  {uploadedFiles.aadhaarBack ? (
                    <div className="file-selected">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20,6 9,17 4,12" />
                      </svg>
                    </div>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  )}
                  <input
                    id="aadhaar-back-edit"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload("aadhaarBack", e.target.files)}
                    style={{ display: "none" }}
                  />
                </div>
                {uploadedFiles.aadhaarBack && <p className="file-name-edit">{uploadedFiles.aadhaarBack.name}</p>}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button className="submit-btn-edit" onClick={handleSubmit} disabled={saving}>
            {saving ? "Saving..." : "Submit"}
          </button>

          {/* Terms & Conditions */}
          <div className="terms-section">
            <label className="terms-checkbox-label">
              <input
                type="checkbox"
                checked={agreeToTC}
                onChange={(e) => setAgreeToTC(e.target.checked)}
                className="terms-checkbox-input"
              />
              <div className="terms-checkbox-custom">
                {agreeToTC && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                )}
              </div>
              <span className="terms-text">Agree to T&C</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditTailorProfile
