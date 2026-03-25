"use client"
import { useState, useEffect } from "react"
import axios from "axios"
import "./MobileProfileEditForms.css" // Using the consolidated CSS file

const API_BASE_URL = "https://dashboard.tailorix.in/api"

const MobileUploadCatalogue = ({ onClose, onBack, tailorProfile, fetchTailorProfile }) => {
  const [existingPhotos, setExistingPhotos] = useState([])
  const [newPhotos, setNewPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    fetchExistingPhotos()
  }, [])

  const fetchExistingPhotos = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      if (!token) {
        setMessage("Authentication token not found. Please log in.")
        setLoading(false)
        return
      }
      const response = await axios.get(`${API_BASE_URL}/auth/profile`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.data.success) {
        const workPhotos = response.data.data.user.workPhotos || []
        setExistingPhotos(
          workPhotos.map((photo, index) => ({
            id: index,
            url: photo,
            isMain: index === 0,
          })),
        )
      } else {
        setMessage(response.data.message || "Failed to fetch existing photos.")
      }
    } catch (error) {
      console.error("Error fetching photos:", error)
      setMessage(error.response?.data?.message || "Network error. Failed to load photos.")
    } finally {
      setLoading(false)
    }
  }

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files)
    if (files.length > 0) {
      const photoObjects = files.map((file, index) => ({
        id: Date.now() + index,
        file,
        preview: URL.createObjectURL(file),
        isNew: true,
      }))
      setNewPhotos([...newPhotos, ...photoObjects])
    }
  }

  const removeNewPhoto = (photoId) => {
    setNewPhotos(newPhotos.filter((photo) => photo.id !== photoId))
  }

const removeExistingPhoto = async (photoIndex) => {
  setMessage("")
  try {
    const token = localStorage.getItem("token")
    if (!token) {
      setMessage("Authentication token not found. Please log in.")
      return
    }

    // Get current user data to find the photo list
    const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })

    if (!profileResponse.data.success) {
      throw new Error(profileResponse.data.message || "Failed to fetch profile")
    }

    const currentWorkPhotos = profileResponse.data.data.user.workPhotos || []
    const updatedWorkPhotos = currentWorkPhotos.filter((_, index) => index !== photoIndex)

    // Send request to backend to update the profile with new photo list
    const updateResponse = await axios.put(`${API_BASE_URL}/auth/profile`, {
      workPhotos: updatedWorkPhotos,
    }, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })

    if (!updateResponse.data.success) {
      throw new Error(updateResponse.data.message || "Failed to update profile")
    }

    // Update local state
    setExistingPhotos(updatedWorkPhotos)
    setMessage("Photo removed successfully!")
    if (fetchTailorProfile) {
      fetchTailorProfile() // optional re-fetch
    }
  } catch (error) {
    console.error("Error removing photo:", error)
    setMessage(error.response?.data?.message || "Failed to remove photo. Please try again.")
  }
}

  const handleUpload = async () => {
    if (newPhotos.length === 0) {
      setMessage("Please select photos to upload")
      return
    }

    setUploading(true)
    setMessage("")
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        setMessage("Authentication token not found. Please log in.")
        setUploading(false)
        return
      }

      // Get current user email (or ID) for the upload endpoint
      const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (!profileResponse.data.success) {
        throw new Error(profileResponse.data.message || "Failed to fetch profile for upload")
      }

      const userEmail = profileResponse.data.data.user.email

      const formData = new FormData()
      formData.append("email", userEmail) // Assuming backend uses email to identify user

      newPhotos.forEach((photo) => {
        formData.append("referenceImages", photo.file)
      })

      const response = await axios.post(`${API_BASE_URL}/auth/upload-work-photos`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data", // Important for FormData
        },
      })

      if (response.data.success) {
        setMessage(`${response.data.data.uploadedCount} photos uploaded successfully!`)
        // Refresh existing photos and clear new photos
        await fetchExistingPhotos()
        setNewPhotos([])
        if (fetchTailorProfile) {
          fetchTailorProfile() // Re-fetch profile in parent to update displayed info
        }
      } else {
        setMessage(response.data.message || "Failed to upload photos.")
      }
    } catch (error) {
      console.error("Error uploading photos:", error)
      setMessage(error.response?.data?.message || "Failed to upload photos. Please try again.")
    } finally {
      setUploading(false)
    }
  }

  const getImageUrl = (photoPath) => {
    if (photoPath.startsWith("http")) {
      return photoPath
    }
    const cleanPath = photoPath.replace(/^\/+/, "")
    return `https://dashboard.tailorix.in/${cleanPath}`
  }

  if (loading) {
    return (
      <div className="mobile-fullscreen-popup">
        <div className="mobile-edit-header">
          <h1 className="mobile-edit-title">Upload Catalogue</h1>
        </div>
        <div className="mobile-loading-container">
          <div className="mobile-loading-spinner"></div>
          <p>Loading photos...</p>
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
        <h1 className="mobile-edit-title">Upload Catalogue</h1>
        <div className="mobile-header-spacer"></div>
      </div>

      {/* Form Content */}
      <div className="mobile-edit-content">
        {message && (
          <div className="mobile-form-message" style={{ color: message.includes("success") ? "green" : "red" }}>
            {message}
          </div>
        )}

        {/* Existing Photos */}
        {existingPhotos.length > 0 && (
          <div className="mobile-form-group">
            <label className="mobile-form-label">Current Work Photos ({existingPhotos.length})</label>
            <div className="mobile-photos-grid">
              {existingPhotos.map((photo, index) => (
                <div key={index} className="mobile-photo-item">
                  <img
                    src={getImageUrl(photo.url) || "/placeholder.svg"}
                    alt={`Work photo ${index + 1}`}
                    className="mobile-photo-preview"
                    crossOrigin="anonymous"
                    onError={(e) => {
                      console.error("Image failed to load:", e.target.src)
                      e.target.style.display = "none" // Hide broken image
                    }}
                  />
                  {index === 0 && <div className="mobile-main-photo-badge">Main</div>}
                  <button type="button" className="mobile-remove-photo-btn" onClick={() => removeExistingPhoto(index)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upload New Photos */}
        <div className="mobile-form-group">
          <label className="mobile-form-label">Add New Photos</label>
          <div className="mobile-upload-area" onClick={() => document.getElementById("photo-upload").click()}>
            <div className="mobile-upload-content">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21,15 16,10 5,21" />
              </svg>
              <p>Click to select photos or drag and drop</p>
              <span className="mobile-upload-hint">Maximum 5 photos, 5MB each</span>
            </div>
            <input
              id="photo-upload"
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => handleFileSelect(e)}
              style={{ display: "none" }}
            />
          </div>
        </div>

        {/* New Photos Preview */}
        {newPhotos.length > 0 && (
          <div className="mobile-form-group">
            <label className="mobile-form-label">New Photos to Upload ({newPhotos.length})</label>
            <div className="mobile-photos-grid">
              {newPhotos.map((photo) => (
                <div key={photo.id} className="mobile-photo-item">
                  <img src={photo.preview || "/placeholder.svg"} alt="New photo" className="mobile-photo-preview" />
                  <div className="mobile-new-photo-badge">New</div>
                  <button type="button" className="mobile-remove-photo-btn" onClick={() => removeNewPhoto(photo.id)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upload Button */}
        {newPhotos.length > 0 && (
          <button className="mobile-submit-btn" onClick={handleUpload} disabled={uploading}>
            {uploading ? "Uploading..." : `Upload ${newPhotos.length} Photos`}
          </button>
        )}
      </div>
    </div>
  )
}

export default MobileUploadCatalogue
