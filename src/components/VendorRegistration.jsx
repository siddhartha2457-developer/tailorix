"use client"
import { useEffect, useState } from "react"
import "./VendorRegistration.css"
import vendor from "../assets/imagess/bbaners.png"
import { useNavigate } from "react-router-dom"
import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

const VendorRegistration = () => {
  const [formData, setFormData] = useState({
    businessName: "",
    fullName: "",
    lastName: "",
    phoneNumber: "",
    email: "", // Changed from "Example125@gmail.com" to empty string
    whatsappUpdates: true,
    sameAsMobile: true,
    password: "",
    address1: "",
    address2: "",
    address3: "",
    pincode: "", // Added pincode field
    pickupDelivery: true,
    gender: "", // Added gender field
    tailorType: "", // Added tailor type field
    charges: [
      { service: "", price: "" },
      { service: "", price: "" },
    ],
  })

  const [uploadedFiles, setUploadedFiles] = useState({
    aadhaarFront: null,
    aadhaarBack: null,
    profilePhotos: [], // Changed from single profilePhoto to array
  })

  const [coordinates, setCoordinates] = useState({
    latitude: "",
    longitude: "",
  })

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleChargeChange = (index, field, value) => {
    const newCharges = [...formData.charges]
    newCharges[index][field] = value
    setFormData((prev) => ({
      ...prev,
      charges: newCharges,
    }))
  }

  const addChargeRow = () => {
    setFormData((prev) => ({
      ...prev,
      charges: [...prev.charges, { service: "", price: "" }],
    }))
  }

  const handleFileUpload = (type, files) => {
    setUploadedFiles((prev) => {
      if (type === "profilePhotos") {
        // Handle multiple profile photos
        return {
          ...prev,
          profilePhotos: [...prev.profilePhotos, ...files],
        }
      }
      return {
        ...prev,
        [type]: files[0], // Single file for other types
      }
    })
  }

  const handleSubmit = async () => {
    if (!isFormValid()) return
    setLoading(true)
    if (!navigator.geolocation) {
      toast.info("Geolocation is not supported. Using manual input.")
      setLoading(false)
      return submitWithCoordinates()
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        submitWithCoordinates(latitude, longitude)
      },
      (error) => {
        console.warn("Geolocation error:", error)
        if (coordinates.latitude && coordinates.longitude) {
          submitWithCoordinates(coordinates.latitude, coordinates.longitude)
        } else {
          toast.error("Location access denied. Please enter latitude and longitude manually.")
          setLoading(false)
        }
      },
    )
  }

  const submitWithCoordinates = async (lat, lng) => {
    setLoading(true)
    const payload = {
      firstName: formData.fullName,
      lastName: formData.lastName,
      email: formData.email,
      password: formData.password,
      role: "tailor",
      phone: formData.phoneNumber,
      businessName: formData.businessName,
      businessAddress: {
        street: formData.address1,
        city: formData.address2,
        state: formData.address3,
        pincode: formData.pincode, // Include pincode in businessAddress object
      },
      pickupDelivery: formData.pickupDelivery,
      gender: formData.gender,
      tailorType: formData.tailorType,
      services: formData.charges.filter((c) => c.service && c.price).map((c) => ({ name: c.service, price: c.price })),
      location: {
        type: "Point",
        coordinates: [Number.parseFloat(lng), Number.parseFloat(lat)],
      },
    }

    console.log("📤 Payload being sent to backend:", payload)

    try {
      const response = await fetch("https://dashboard.tailorix.in/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      const result = await response.json()
      console.log("📥 Full backend response:", result)

      if (result.success) {
        toast.success("✅ Registration successful. Please verify your email.")

        // Upload files after successful registration
        try {
          const docResult = await uploadDocuments()
          if (docResult.success === false) {
            console.warn("Document upload failed:", docResult.error)
            toast.warn("⚠️ Registration successful, but document upload failed. You can upload documents later.", {
        autoClose: 5000
      }); 
          }

          const photoResult = await uploadProfilePhotos()
          if (photoResult.success === false) {
            console.warn("Work photos upload failed:", photoResult.error)
          toast.warn("⚠️ Registration successful, but work photos upload failed. You can upload photos later.", {
        autoClose: 5000
      });
          }
        } catch (uploadError) {
          console.error("Upload error:", uploadError)
         toast.error("⚠️ Registration successful, but file uploads failed. You can upload files later.", {
      autoClose: 5000
    });
        }

        navigate(`/verify-email/${encodeURIComponent(formData.email)}`)
      } else {
        // Show backend errors with toastify
        if (result.errors && Array.isArray(result.errors)) {
          result.errors.forEach(err => {
            toast.error(`${err.param || "Field"}: ${err.msg || err}`)
          })
        } else {
          toast.error(result.message || "❌ Registration failed.")
        }
      }
    } catch (err) {
      console.error("❌ Network or server error:", err)
      alert("Something went wrong!\n" + err.message)
    } finally {
      setLoading(false)
    }
  }

  const uploadDocuments = async () => {
    console.log("[FRONTEND] uploadDocuments called")

    // Check if both Aadhaar files are selected
    if (!uploadedFiles.aadhaarFront || !uploadedFiles.aadhaarBack) {
      console.log("[FRONTEND] Skipping document upload - missing files:", {
        aadhaarFront: !!uploadedFiles.aadhaarFront,
        aadhaarBack: !!uploadedFiles.aadhaarBack,
      })
      return { success: true, message: "No documents to upload" }
    }

    const form = new FormData()
    form.append("email", formData.email)
    form.append("aadhaarFront", uploadedFiles.aadhaarFront)
    form.append("aadhaarBack", uploadedFiles.aadhaarBack)

    // Log what we're sending
    console.log("[FRONTEND] Uploading documents for email:", formData.email)
    console.log("[FRONTEND] Aadhaar Front:", uploadedFiles.aadhaarFront.name, uploadedFiles.aadhaarFront.size, "bytes")
    console.log("[FRONTEND] Aadhaar Back:", uploadedFiles.aadhaarBack.name, uploadedFiles.aadhaarBack.size, "bytes")

    try {
      const res = await fetch("https://dashboard.tailorix.in/api/auth/upload-documents", {
        method: "POST",
        body: form,
      })

      const result = await res.json()
      console.log("[FRONTEND] Document upload response:", result)

      if (!res.ok) {
        console.error("[FRONTEND] Document upload failed with status:", res.status)
        console.error("[FRONTEND] Error details:", result)
        // Don't throw error, just log it so registration can continue
        return { success: false, error: result.message || "Document upload failed" }
      }

      return result
    } catch (error) {
      console.error("[FRONTEND] Document upload network error:", error)
      return { success: false, error: error.message }
    }
  }

  // NEW: Upload profile photos function
  const uploadProfilePhotos = async () => {
    if (!uploadedFiles.profilePhotos || uploadedFiles.profilePhotos.length === 0) {
      console.log("[FRONTEND] Skipping profile photos upload - no photos selected")
      return { success: true, message: "No profile photos to upload" }
    }

    console.log("[FRONTEND] uploadProfilePhotos called with", uploadedFiles.profilePhotos.length, "photos")

    const form = new FormData()
    form.append("email", formData.email)

    uploadedFiles.profilePhotos.forEach((photo, index) => {
      form.append("referenceImages", photo) // Changed from "workPhotos" to "referenceImages"
      console.log(`[FRONTEND] Adding photo ${index + 1}:`, photo.name, photo.size, "bytes")
    })

    try {
      const res = await fetch("https://dashboard.tailorix.in/api/auth/upload-work-photos", {
        method: "POST",
        body: form,
      })

      const result = await res.json()
      console.log("[FRONTEND] Work photos upload response:", result)

      if (!res.ok) {
        console.error("[FRONTEND] Work photos upload failed with status:", res.status)
        console.error("[FRONTEND] Error details:", result)
        return { success: false, error: result.message || "Work photos upload failed" }
      }

      return result
    } catch (error) {
      console.error("[FRONTEND] Work photos upload network error:", error)
      return { success: false, error: error.message }
    }
  }

  const retryGeolocation = () => {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by this browser.")
    return
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      setCoordinates({
        latitude: position.coords.latitude.toString(),
        longitude: position.coords.longitude.toString(),
      })
      alert("✅ Location captured successfully!")
    },
    (error) => {
      console.error("Geolocation retry error:", error)
      alert("⚠️ Location access is still blocked. Please allow location in your browser settings.")
    }
  )
}


  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoordinates({
            latitude: position.coords.latitude.toString(),
            longitude: position.coords.longitude.toString(),
          })
        },
        (error) => {
          // Do nothing, user can enter manually
        },
      )
    }
  }, [])

  const requiredFields = [
    "businessName",
    "fullName",
    "phoneNumber",
    "email",
    "password",
    "address1",
    "address2",
    "address3",
    "pincode",
    "gender",
    "tailorType"
  ]

  const isFormValid = () => {
    for (const field of requiredFields) {
      if (!formData[field] || formData[field].toString().trim() === "") {
        toast.warn(`Please fill the required field: ${field}`)
        return false
      }
    }
    if (!coordinates.latitude || !coordinates.longitude) {
      toast.warn("Please provide location coordinates")
      return false
    }
    if (!uploadedFiles.aadhaarFront || !uploadedFiles.aadhaarBack) {
      toast.warn("Please upload both Aadhaar front and back images")
      return false
    }
    return true
  }

  return (
    <div className="vendor-registration">
      <div className="vendor-gradient-wrapper" />
      <div className="vendor-container">
        <div className="vendor-image-section">
          <img src={vendor || "/placeholder.svg"} alt="Tailor with sewing machine" className="vendor-hero-image" />
        </div>
        <div className="vendor-form-section">
          <div className="vendor-form-header">
            <h1 className="main-title">Vendor Information</h1>
          </div>
          <div className="form-containers">
            {/* Business Name Container */}
            <div className="form-container">
              <div className="container-content">
                <h3 className="container-title">Business Name</h3>
                <p className="container-desc">You can add your shop name for better reach.</p>
                <div className="input-container">
                  <input
                    type="text"
                    placeholder="Business, Shop, Boutique Name"
                    value={formData.businessName}
                    onChange={(e) => handleInputChange("businessName", e.target.value)}
                    className="form-input-vd"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Owner Details Container */}
            <div className="form-container">
              <div className="container-content">
                <h3 className="container-title">Owner details</h3>
                <p className="container-desc">
                  Tailorix will use these details for all business Communications and updates
                </p>
                <div className="input-row">
                  <input
                    type="text"
                    placeholder="Full name*"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                    className="form-input-vd"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    className="form-input-vd"
                  />
                </div>
                <div className="phone-input-container">
                  <div className="country-code">+91</div>
                  <input
                    type="tel"
                    placeholder="00000 00000"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                    className="form-input-vd phone-input"
                    required
                  />
                </div>
                <div className="input-container">
                  <input
                  placeholder="Email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="form-input-vd email-input"
                    required
                  />
                </div>
                <div className="password-input-container">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    className="form-input-vd password-input"
                    required
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="password-toggle-btn">
                    {showPassword ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Gender Container */}
            <div className="form-container">
              <div className="container-content">
                <h3 className="container-title">Gender</h3>
                <p className="container-desc">Please select your gender for profile completion</p>
                <select
                  value={formData.gender}
                  onChange={(e) => handleInputChange("gender", e.target.value)}
                  className="form-input-vd"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Tailor Type Container */}
            <div className="form-container">
              <div className="container-content">
                <h3 className="container-title">Tailor Type</h3>
                <p className="container-desc">Select your specialization to help customers find the right services</p>
                <select
                  value={formData.tailorType}
                  onChange={(e) => handleInputChange("tailorType", e.target.value)}
                  className="form-input-vd"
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
            </div>

            {/* Business Address Container */}
            <div className="form-container">
              <div className="container-content">
                <h3 className="container-title">Business Address</h3>
                <p className="container-desc">Complete address details for your shop, business, or boutique location</p>
                <input
                  type="text"
                  placeholder="Street Address*"
                  value={formData.address1}
                  onChange={(e) => handleInputChange("address1", e.target.value)}
                  className="form-input-vd"
                  required
                />
                <div className="input-row">
                  <input
                    type="text"
                    placeholder="City*"
                    value={formData.address2}
                    onChange={(e) => handleInputChange("address2", e.target.value)}
                    className="form-input-vd"
                    required
                  />
                  <input
                    type="text"
                    placeholder="State*"
                    value={formData.address3}
                    onChange={(e) => handleInputChange("address3", e.target.value)}
                    className="form-input-vd"
                    required
                  />
                </div>
                <input
                  type="text"
                  placeholder="Pincode*"
                  value={formData.pincode}
                  onChange={(e) => handleInputChange("pincode", e.target.value)}
                  className="form-input-vd"
                  required

                />
              </div>
            </div>

            {/* Location Coordinates Container */}
            <div className="form-container">
              <div className="container-content">
                <h3 className="container-title">Location Coordinates</h3>
                <p className="container-desc">
                  GPS coordinates will be auto-detected. Enter manually if location access is blocked
                </p>
                <div className="input-row">
                  <input
                    type="text"
                    placeholder="Latitude (auto-detected)"
                    value={coordinates.latitude}
                    onChange={(e) => setCoordinates({ ...coordinates, latitude: e.target.value })}
                    className="form-input-vd"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Longitude (auto-detected)"
                    value={coordinates.longitude}
                    onChange={(e) => setCoordinates({ ...coordinates, longitude: e.target.value })}
                    className="form-input-vd"
                    required
                  />
                </div>
                                    <button
                      type="button"
                      onClick={retryGeolocation}
                      className="retry-location-btn"
                      style={{
                        marginTop: "10px",
                        padding: "8px 14px",
                        backgroundColor: "#3f83f8",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      Retry Location Access
                    </button>

              </div>
            </div>

            {/* Upload Aadhaar Container */}
<div className="form-container">
  <div className="container-content">
    <h3 className="container-title">Upload Aadhaar</h3>
    <div className="upload-row">
      <div className="upload-group">
        <p className="upload-label">Upload Front</p>
        <div
          className="upload-box"
          onClick={() => document.getElementById("aadhaar-front").click()}
        >
          {uploadedFiles.aadhaarFront ? (
            <div className="file-selected">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="20,6 9,17 4,12" />
              </svg>
            </div>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          )}
          <input
            id="aadhaar-front"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => handleFileUpload("aadhaarFront", e.target.files)}
            style={{ display: "none" }}
            required
          />
        </div>
        <small className="file-info">Allowed: PDF, JPEG, PNG</small>
        {uploadedFiles.aadhaarFront && (
          <p className="file-name">{uploadedFiles.aadhaarFront.name}</p>
        )}
      </div>

      <div className="upload-group">
        <p className="upload-label">Upload Back</p>
        <div
          className="upload-box"
          onClick={() => document.getElementById("aadhaar-back").click()}
        >
          {uploadedFiles.aadhaarBack ? (
            <div className="file-selected">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="20,6 9,17 4,12" />
              </svg>
            </div>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          )}
          <input
            id="aadhaar-back"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => handleFileUpload("aadhaarBack", e.target.files)}
            style={{ display: "none" }}
          />
        </div>
        <small className="file-info">Allowed: PDF, JPEG, PNG</small>
        {uploadedFiles.aadhaarBack && (
          <p className="file-name">{uploadedFiles.aadhaarBack.name}</p>
        )}
      </div>
    </div>
  </div>
</div>


            {/* Upload Profile Photos Container */}
            <div className="form-container">
              <div className="container-content">
                <h3 className="container-title">Upload Profile Photos</h3>
                <p className="container-desc">
                  You can upload up to 5 profile photos. First photo will be your main profile photo.
                </p>
                <div className="upload-group single-upload">
                  <p className="upload-label">Select Multiple Photos</p>
                  <div className="upload-box single" onClick={() => document.getElementById("profile-photos").click()}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    <input
                      id="profile-photos"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => handleFileUpload("profilePhotos", Array.from(e.target.files))}
                      style={{ display: "none" }}
                    />
                  </div>
                  {uploadedFiles.profilePhotos.length > 0 && (
                    <div className="uploaded-files-preview">
                      <p>{uploadedFiles.profilePhotos.length} photos selected</p>
                      <div className="file-list">
                        {uploadedFiles.profilePhotos.map((file, index) => (
                          <div key={index} className="file-item">
                            <span>{file.name}</span>
                            {index === 0 && <span className="main-badge">Main</span>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Your Offers Container */}
            <div className="form-container">
              <div className="container-content">
                <h3 className="container-title">Your offers</h3>
                <p className="container-desc">Offer best prices to your customers, and other offers</p>
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.pickupDelivery}
                      onChange={(e) => handleInputChange("pickupDelivery", e.target.checked)}
                      className="checkbox-input"
                    />
                    <div className="checkbox-custom">
                      {formData.pickupDelivery && (
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                        >
                          <polyline points="20,6 9,17 4,12" />
                        </svg>
                      )}
                    </div>
                    <span>Pickup and delivery service</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Add Your Charges Container */}
            <div className="form-container">
              <div className="container-content">
                <h3 className="container-title">Add your charges</h3>
                {formData.charges.map((charge, index) => (
                  <div key={index} className="charge-row">
                    <input
                      type="text"
                      placeholder="Service Name"
                      value={charge.service}
                      onChange={(e) => handleChargeChange(index, "service", e.target.value)}
                      className="form-input-vd charge-input"
                    />
                    <input
                      type="number"
                      placeholder="Price"
                      value={charge.price}
                      onChange={(e) => handleChargeChange(index, "price", e.target.value)}
                      className="form-input-vd charge-input"
                    />
                    {index === formData.charges.length - 1 && (
                      <button type="button" onClick={addChargeRow} className="add-charge-btn">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </button>
                    )}
                  </div>
                ))}
                <button onClick={handleSubmit} className="submit-btn">
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer position="top-center" autoClose={4000} />

      {loading && (
  <div className="vendor-loading-overlay">
    <div className="vendor-spinner">
      <svg width="60" height="60" viewBox="0 0 50 50">
        <circle
          className="path"
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="#e91e63"
          strokeWidth="5"
        />
      </svg>
      <div className="loading-text">Registering your account...</div>
    </div>
  </div>
)}
    </div>
  )
}

export default VendorRegistration
