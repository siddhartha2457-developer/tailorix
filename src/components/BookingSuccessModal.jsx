import React from "react"
import { useNavigate } from "react-router-dom"
import "./BookingSuccessModal.css"
import thank from "../assets/imagess/thankyou-right.png"

const BookingSuccessModal = () => {
  const navigate = useNavigate()

  const handleBackToHome = () => {
    navigate("/") // Navigate to home page
  }

  return (
    <div className="booking-success-overlay">
      <div className="booking-success-modal">
        <div className="success-icon">
          <img src={thank} alt="thank-you-img" style={{ width: "94px" }} />
        </div>

        <h2 className="success-title">Thank you</h2>
        <p className="success-message">Booking Request has been sent successfully</p>

        <button className="back-home-btn" onClick={handleBackToHome}>
          Back to Home
        </button>
      </div>
    </div>
  )
}

export default BookingSuccessModal
