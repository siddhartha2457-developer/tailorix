"use client"

import { Star, Phone, Mail, MapPin } from "lucide-react"
import { useState } from "react"
import "./TailorDetailsPopupAdminEdit.css"

// Placeholder for Aadhaar images - replace with actual URLs from backend
const AADHAAR_FRONT_PLACEHOLDER = "./imageplaceholder.jpg"
const AADHAAR_BACK_PLACEHOLDER = "./imageplaceholder.jpg"

// Profile image from the provided screenshot
const PROFILE_IMAGE_PLACEHOLDER =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hWPmP1rvALKBfbidKUpfMibAQi1pmG.png"

const TailorDetailsPopupAdminEdit = ({ isOpen, onClose, tailorData, onUpdateStatus }) => {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  if (!isOpen || !tailorData) return null

  const handleApprove = async () => {
    setLoading(true)
    setMessage("")
    const success = await onUpdateStatus(tailorData._id, true) // Set isActive to true
    if (success) {
      setMessage("Tailor approved successfully!")
      setTimeout(onClose, 1500) // Close after a short delay
    } else {
      setMessage("Failed to approve tailor. Please try again.")
    }
    setLoading(false)
  }

  const handleReject = async () => {
    setLoading(true)
    setMessage("")
    const success = await onUpdateStatus(tailorData._id, false) // Set isActive to false (block)
    if (success) {
      setMessage("Tailor rejected/blocked successfully!")
      setTimeout(onClose, 1500) // Close after a short delay
    } else {
      setMessage("Failed to reject tailor. Please try again.")
    }
    setLoading(false)
  }

  const formatAddress = (address) => {
    if (!address) return "Address not available"
    const parts = []
    if (address.street) parts.push(address.street)
    if (address.landmark) parts.push(address.landmark)
    if (address.city) parts.push(address.city)
    if (address.state) parts.push(address.state)
    if (address.pincode) parts.push(address.pincode)
    return parts.filter(Boolean).join(", ")
  }

  // Helper to get profile image, prioritizing workPhotos[0] then profileImage, then placeholder
  const getProfileImage = () => {
    if (tailorData.workPhotos && tailorData.workPhotos.length > 0) {
      const photoPath = tailorData.workPhotos[0]
      const cleanPath = photoPath.replace(/^\/+/, "").replace(/\\/g, "/")
      return `https://dashboard.tailorix.in/${cleanPath}`
    }
    if (tailorData.profileImage) {
      return tailorData.profileImage
    }
    return PROFILE_IMAGE_PLACEHOLDER
  }

  return (
    <div className="tailor-details-popup-overlay-adminedit" onClick={onClose}>
      <div className="tailor-details-popup-adminedit" onClick={(e) => e.stopPropagation()}>
        {/* Header Section */}
        <div className="profile-header-adminedit">
          <img
            src={getProfileImage() || "/placeholder.svg"}
            alt={tailorData.firstName}
            className="profile-image-adminedit"
            crossOrigin="anonymous"
            onError={(e) => {
              e.target.src = PROFILE_IMAGE_PLACEHOLDER
            }}
          />
          <div className="name-details-adminedit">
            <h2 className="tailor-name-adminedit">
              {tailorData.firstName} {tailorData.lastName}
            </h2>
            <p className="business-name-adminedit">{tailorData.businessName || "N/A"}</p>
          </div>
        </div>

        {/* Info Card */}
        <div className="info-card-adminedit">
          <div className="stats-row-adminedit">
            <div className="stat-item-adminedit">
              <Star size={16} fill="#FFC107" strokeWidth={0} />
              <span>{tailorData.rating?.average?.toFixed(1) } Ratings</span>
            </div>
            <div className="stat-item-adminedit">
              <Star size={16} fill="#FFC107" strokeWidth={0} />
              <span>{tailorData.rating?.count || "0"} Reviews</span>
            </div>
            <div className="stat-item-adminedit">
              <Star size={16} fill="#FFC107" strokeWidth={0} />
              <span>99% Response rate</span>
            </div>
          </div>

          <div className="contact-info-adminedit">
            <p>
              <Phone size={16} /> Contact: {tailorData.phone || "N/A"}
            </p>
            <p>
              <Mail size={16} /> Email: {tailorData.email || "N/A"}
            </p>
            <p>
              <MapPin size={16} /> Address:{" "}
              {tailorData.businessAddress
                ? formatAddress(tailorData.businessAddress)
                : tailorData.address
                  ? formatAddress(tailorData.address)
                  : "N/A"}
            </p>
          </div>
        </div>

        {/* Aadhaar Documents Section */}
        <div className="aadhaar-section-adminedit">
          <div className="aadhaar-card-container-adminedit">
            <span className="aadhaar-label-adminedit">Aadhar Front</span>
            <img
              src={
                tailorData.documents?.aadhaarFront
                  ? `https://dashboard.tailorix.in/${tailorData.documents.aadhaarFront.replace(/\\/g, "/")}`
                  : AADHAAR_FRONT_PLACEHOLDER
              }
              alt="Aadhaar Front"
              className="aadhaar-image-adminedit"
              crossOrigin="anonymous"
              onError={(e) => {
                e.target.src = AADHAAR_FRONT_PLACEHOLDER
              }}
            />
            {/* Note: In a real application, you would fetch and display the actual document image here. */}
          </div>
          <div className="aadhaar-card-container-adminedit">
            <span className="aadhaar-label-adminedit">Aadhar Back</span>
            <img
              src={
                tailorData.documents?.aadhaarBack
                  ? `https://dashboard.tailorix.in/${tailorData.documents.aadhaarBack.replace(/\\/g, "/")}`
                  : AADHAAR_BACK_PLACEHOLDER
              }
              alt="Aadhaar Back"
              className="aadhaar-image-adminedit"
              crossOrigin="anonymous"
              onError={(e) => {
                e.target.src = AADHAAR_BACK_PLACEHOLDER
              }}
            />
            {/* Note: In a real application, you would fetch and display the actual document image here. */}
          </div>
        </div>

        {message && <div className="form-message-adminedit">{message}</div>}

        {/* Action Buttons */}
        <div className="action-buttons-adminedit">
          <button className="reject-button-adminedit" onClick={handleReject} disabled={loading}>
            {loading ? "Processing..." : "Reject"}
          </button>
          <button className="approve-button-adminedit" onClick={handleApprove} disabled={loading}>
            {loading ? "Processing..." : "Approve"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default TailorDetailsPopupAdminEdit
