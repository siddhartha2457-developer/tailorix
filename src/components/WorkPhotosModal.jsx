"use client"
import { useState } from "react"
import "./WorkPhotosModal.css"

const WorkPhotosModal = ({ workPhotos, tailorName, onClose }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  const getImageUrl = (photoPath) => {
    const cleanPath = photoPath.replace(/^\/+/, "")
    const fullUrl = `https://dashboard.tailorix.in/${cleanPath}`
    console.log("Modal image URL:", fullUrl)
    return fullUrl
  }

  if (!workPhotos || workPhotos.length === 0) {
    return null
  }

  const handlePrevious = () => {
    setSelectedImageIndex((prev) => (prev > 0 ? prev - 1 : workPhotos.length - 1))
  }

  const handleNext = () => {
    setSelectedImageIndex((prev) => (prev < workPhotos.length - 1 ? prev + 1 : 0))
  }

  const handleThumbnailClick = (index) => {
    setSelectedImageIndex(index)
  }

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div className="work-photos-modal-overlay" onClick={handleBackdropClick}>
      <div className="work-photos-modal">
        <div className="modal-header-wf">
          <h2>{tailorName}'s Work Photos</h2>
          <button className="close-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="modal-content-wp">
          <div className="main-image-container">
            <button className="nav-btn prev-btn" onClick={handlePrevious}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15,18 9,12 15,6"></polyline>
              </svg>
            </button>

            <div className="main-image-wrapper">
              <img
                src={getImageUrl(workPhotos[selectedImageIndex]) || "/placeholder.svg"}
                alt={`Work photo ${selectedImageIndex + 1}`}
                className="main-work-image"
                crossOrigin="anonymous"
                onLoad={(e) => console.log("Modal image loaded:", e.target.src)}
                onError={(e) => {
                  console.error("Modal image failed to load:", e.target.src)
                  e.target.style.display = "none"
                }}
              />
              <div className="image-counter">
                {selectedImageIndex + 1} / {workPhotos.length}
              </div>
            </div>

            <button className="nav-btn next-btn" onClick={handleNext}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9,18 15,12 9,6"></polyline>
              </svg>
            </button>
          </div>

          <div className="thumbnails-container">
            <div className="thumbnails-grid">
              {workPhotos.map((photo, index) => (
                <div
                  key={index}
                  className={`thumbnail ${index === selectedImageIndex ? "active" : ""}`}
                  onClick={() => handleThumbnailClick(index)}
                >
                  <img
                    src={getImageUrl(photo) || "/placeholder.svg"}
                    alt={`Thumbnail ${index + 1}`}
                    className="thumbnail-image"
                    crossOrigin="anonymous"
                    onError={(e) => {
                      console.error("Thumbnail failed to load:", e.target.src)
                      e.target.style.display = "none"
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WorkPhotosModal
