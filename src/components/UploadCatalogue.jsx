"use client"
import { useState, useEffect } from "react"
import "./EditTailorProfile.css"

const UploadCatalogue = ({ onClose, onBack }) => {
  const [existingPhotos, setExistingPhotos] = useState([])
  const [newPhotos, setNewPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    fetchExistingPhotos()
  }, [])

  const fetchExistingPhotos = async () => {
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
        const workPhotos = data.data.user.workPhotos || []
        setExistingPhotos(
          workPhotos.map((photo, index) => ({
            id: index,
            url: photo,
            isMain: index === 0,
          })),
        )
      }
    } catch (error) {
      console.error("Error fetching photos:", error)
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
    try {
      const token = localStorage.getItem("token")

      // Get current user data
      const profileResponse = await fetch("https://dashboard.tailorix.in/api/auth/profile", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (!profileResponse.ok) {
        throw new Error("Failed to fetch profile")
      }

      const profileData = await profileResponse.json()
      const currentWorkPhotos = profileData.data.user.workPhotos || []

      // Remove the photo at the specified index
      const updatedWorkPhotos = currentWorkPhotos.filter((_, index) => index !== photoIndex)

      // Update the profile with new work photos array
      const updateResponse = await fetch("https://dashboard.tailorix.in/api/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ workPhotos: updatedWorkPhotos }),
      })

      if (!updateResponse.ok) {
        throw new Error("Failed to update profile")
      }

      // Update local state
      setExistingPhotos(existingPhotos.filter((_, index) => index !== photoIndex))
      alert("Photo removed successfully!")
    } catch (error) {
      console.error("Error removing photo:", error)
      alert("Failed to remove photo. Please try again.")
    }
  }

  const handleUpload = async () => {
    if (newPhotos.length === 0) {
      alert("Please select photos to upload")
      return
    }

    try {
      setUploading(true)
      const token = localStorage.getItem("token")

      // Get current user email
      const profileResponse = await fetch("https://dashboard.tailorix.in/api/auth/profile", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (!profileResponse.ok) {
        throw new Error("Failed to fetch profile")
      }

      const profileData = await profileResponse.json()
      const userEmail = profileData.data.user.email

      const formData = new FormData()
      formData.append("email", userEmail)

      newPhotos.forEach((photo) => {
        formData.append("referenceImages", photo.file)
      })

      const response = await fetch("https://dashboard.tailorix.in/api/auth/upload-work-photos", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to upload photos")
      }

      const result = await response.json()
      console.log("Upload successful:", result)

      // Refresh existing photos
      await fetchExistingPhotos()
      setNewPhotos([])
      alert(`${result.data.uploadedCount} photos uploaded successfully!`)
    } catch (error) {
      console.error("Error uploading photos:", error)
      alert("Failed to upload photos. Please try again.")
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
      <div className="profile-popup-overlay" onClick={onClose}>
        <div className="profile-popup-exact" onClick={(e) => e.stopPropagation()}>
          <div className="profile-popup-header">
            <button className="back-btn-edit" onClick={onBack}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15,18 9,12 15,6"></polyline>
              </svg>
            </button>
            <h2>Upload Catalogue</h2>
          </div>
          <div className="loading-container" style={{ padding: "40px", textAlign: "center" }}>
            <div className="loading-spinner"></div>
            <p>Loading photos...</p>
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
          <h2>Upload Catalogue</h2>
        </div>

        {/* Form Content */}
        <div className="edit-form-content">
          {/* Existing Photos */}
          {existingPhotos.length > 0 && (
            <div className="form-group">
              <label className="form-label">Current Work Photos ({existingPhotos.length})</label>
              <div className="photos-grid">
                {existingPhotos.map((photo, index) => (
                  <div key={index} className="photo-item">
                    <img
                      src={getImageUrl(photo.url) || "/placeholder.svg"}
                      alt={`Work photo ${index + 1}`}
                      className="photo-preview"
                      crossOrigin="anonymous"
                      onError={(e) => {
                        console.error("Image failed to load:", e.target.src)
                        e.target.style.display = "none"
                      }}
                    />
                    {index === 0 && <div className="main-photo-badge">Main</div>}
                    <button type="button" className="remove-photo-btn" onClick={() => removeExistingPhoto(index)}>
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
          <div className="form-group">
            <label className="form-label">Add New Photos</label>
            <div className="upload-area" onClick={() => document.getElementById("photo-upload").click()}>
              <div className="upload-content">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21,15 16,10 5,21" />
                </svg>
                <p>Click to select photos or drag and drop</p>
                <span className="upload-hint">Maximum 5 photos, 5MB each</span>
              </div>
              <input
                id="photo-upload"
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileSelect}
                style={{ display: "none" }}
              />
            </div>
          </div>

          {/* New Photos Preview */}
          {newPhotos.length > 0 && (
            <div className="form-group">
              <label className="form-label">New Photos to Upload ({newPhotos.length})</label>
              <div className="photos-grid">
                {newPhotos.map((photo) => (
                  <div key={photo.id} className="photo-item">
                    <img src={photo.preview || "/placeholder.svg"} alt="New photo" className="photo-preview" />
                    <div className="new-photo-badge">New</div>
                    <button type="button" className="remove-photo-btn" onClick={() => removeNewPhoto(photo.id)}>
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
            <button className="submit-btn-edit" onClick={handleUpload} disabled={uploading}>
              {uploading ? "Uploading..." : `Upload ${newPhotos.length} Photos`}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default UploadCatalogue
