"use client"

import { useState, useEffect } from "react"
import axios from "axios" // Import axios for API calls
import "./MobileRequestsComponent.css"

// API base URL - consistent with other components
const API_BASE_URL = "https://dashboard.tailorix.in/api"

const MobileRequestsComponent = ({ onClose, onAcceptRequest }) => {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchRequests()
  }, [])

  const fetchRequests = async () => {
    setLoading(true)
    setError(null)
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        setError("Authentication token not found. Please log in.")
        setLoading(false)
        return
      }

      const res = await axios.get(`${API_BASE_URL}/bookings?status=pending`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      const formatted = res.data.data.bookings.map((b) => ({
        id: b._id, // Use actual _id for API calls
        customerName: `${b.customerId.firstName} ${b.customerId.lastName}`,
        address: b.customerId.address ? formatAddress(b.customerId.address) : "N/A",
        time: "4 to 5 days", // Placeholder, adjust if your backend provides this
        phone: b.customerId.phone,
        orderId: `#${b._id.slice(-4).toUpperCase()}`, // last 4 characters for display
        service: b.services?.map((s) => s.name).join(", ") || "Stitching",
        price: `₹${b.totalAmount}`,
        // Include full booking data if needed for onAcceptRequest
        bookingData: b,
      }))

      setRequests(formatted)
    } catch (err) {
      console.error("Error fetching booking requests:", err)
      setError(err.response?.data?.message || "Failed to load requests.")
    } finally {
      setLoading(false)
    }
  }

  // Helper function to format address - consistent with other components
  const formatAddress = (address) => {
    if (!address) return "Address not available"
    const parts = []
    if (address.street) parts.push(address.street)
    if (address.area) parts.push(address.area)
    if (address.city) parts.push(address.city)
    if (address.state) parts.push(address.state)
    if (address.pincode) parts.push(address.pincode)
    return parts.join(", ")
  }

  const updateStatus = async (bookingId, status) => {
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        setError("Authentication token not found. Please log in.")
        return
      }

      await axios.put(
        `${API_BASE_URL}/bookings/${bookingId}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } },
      )
      // Remove updated request from UI
      setRequests((prev) => prev.filter((r) => r.id !== bookingId))

      // If accepted, call the onAcceptRequest callback to update parent component
      if (status === "accepted" && onAcceptRequest) {
        const acceptedRequest = requests.find((r) => r.id === bookingId)
        if (acceptedRequest) {
          onAcceptRequest({ ...acceptedRequest.bookingData, status: "accepted" })
        }
      }
    } catch (err) {
      console.error(`Failed to update booking ${status}:`, err)
      setError(err.response?.data?.message || `Failed to ${status} request.`)
    }
  }

  const handleAccept = (id) => updateStatus(id, "accepted")
  const handleReject = (id) => updateStatus(id, "cancelled") // Assuming "cancelled" for rejection

  if (loading) {
    return (
      <div className="mobile-requests-container-vdm">
        <div className="mobile-requests-header-vdm">
          <h1 className="mobile-requests-title-vdm">Requests</h1>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "calc(100vh - 150px)",
          }}
        >
          <div
            className="mobile-loading-spinner"
            style={{
              width: "40px",
              height: "40px",
              border: "3px solid #f3f3f3",
              borderTop: "3px solid #e91e63",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
              marginBottom: "16px",
            }}
          ></div>
          <p>Loading requests...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mobile-requests-container-vdm">
        <div className="mobile-requests-header-vdm">
          <h1 className="mobile-requests-title-vdm">Requests</h1>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "calc(100vh - 150px)",
            textAlign: "center",
            padding: "20px",
          }}
        >
          <p style={{ color: "red", marginBottom: "16px" }}>Error: {error}</p>
          <button
            onClick={fetchRequests}
            style={{
              padding: "10px 20px",
              backgroundColor: "#e91e63",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mobile-requests-container-vdm">
      {/* Header */}
      <div className="mobile-requests-header-vdm">
        <h1 className="mobile-requests-title-vdm">Requests</h1>
      </div>

      {/* Requests List */}
      <div className="mobile-requests-list-vdm">
        {requests.length === 0 ? (
          <p style={{ textAlign: "center", padding: "32px 0", fontSize: "18px", color: "#666" }}>No new requests</p>
        ) : (
          requests.map((request) => (
            <div key={request.id} className="mobile-request-card-vdm">
              <div className="mobile-request-content-vdm">
                {/* Customer Info */}
                <div className="mobile-customer-section-vdm">
                  <h3 className="mobile-customer-name-vdm">{request.customerName}</h3>
                  <p className="mobile-customer-address-vdm">{request.address}</p>
                  <p className="mobile-customer-time-vdm">Time: {request.time}</p>
                  <p className="mobile-customer-phone-vdm">{request.phone}</p>
                  <p className="mobile-request-price-vdm">Price: {request.price}</p>
                </div>

                {/* Order Info */}
                <div className="mobile-order-section-vdm">
                  <p className="mobile-order-id-vdm">Order: {request.orderId}</p>
                  <p className="mobile-service-type-vdm">{request.service}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mobile-request-actions-vdm">
                <button className="mobile-reject-button-vdm" onClick={() => handleReject(request.id)}>
                  Reject
                </button>
                <button className="mobile-accept-button-vdm" onClick={() => handleAccept(request.id)}>
                  Accept
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default MobileRequestsComponent
