"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios" // Import axios for API calls
import { ArrowLeft } from "lucide-react" 
import "./MobileVendorDashboard.css"
// import RequestsModal from "./RequestsModal" // Assuming this is a separate component
import MobileRequestsComponent from "./MobileRequestsComponent" // Assuming this is a separate component
import MobileDashboardBottomNav from "./MobileDashboardBottomNav" // Assuming this is a separate component
// import MobileTailorProfile from "./MobileTailorProfile"
import MobileTailorProfilePopup from "./MobileTailorProfilePopup"
// Helper function to get main image from work photos - EXACTLY like desktop version
const getMainImageFromWorkPhotos = (workPhotos, fallbackImg) => {
  if (workPhotos && workPhotos.length > 0) {
    const photoPath = workPhotos[0]
    const cleanPath = photoPath.replace(/^\/+/, "")
    return `https://dashboard.tailorix.in/${cleanPath}`
  }
  return fallbackImg
}

// API base URL - consistent with other components
const API_BASE_URL = "https://dashboard.tailorix.in/api"

const MobileVendorDashboard = () => {
  const navigate = useNavigate()
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [showRequests, setShowRequests] = useState(false)
  const [showProfilePopup, setShowProfilePopup] = useState(false)
  const [orders, setOrders] = useState([])
  const [todayEarnings, setTodayEarnings] = useState(0)
  const [requestsCount, setRequestsCount] = useState(0)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)
      const token = localStorage.getItem("token")
      if (!token) {
        setError("Authentication required. Please log in.")
        setLoading(false)
        return
      }

      try {
        // Fetch profile
        const profileRes = await axios.get(`${API_BASE_URL}/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        setProfile(profileRes.data.data.user)

        // Fetch requests count
        const requestsRes = await axios.get(`${API_BASE_URL}/bookings?status=pending`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        setRequestsCount(requestsRes.data.data.bookings?.length || 0)

        // Fetch bookings
        const bookingsRes = await axios.get(
          `${API_BASE_URL}/bookings?status=accepted,in_progress,completed,cancelled`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        )

        const bookings = bookingsRes.data.data.bookings || []

        const formattedOrders = bookings.map((b) => ({
          _id: b._id, // Keep original ID for API calls
          id: `ORD-${b._id.slice(-6).toUpperCase()}`, // Display ID
          customerName: `${b.customerId.firstName} ${b.customerId.lastName}`,
          contact: b.customerId.phone,
          receivedDate: new Date(b.createdAt).toLocaleDateString(),
          deliveryDate: b.deliveryDate ? new Date(b.deliveryDate).toLocaleDateString() : "-",
          amount: b.totalAmount,
          status: b.status || "pending",
          services: b.services?.map((s) => `${s.name} (x${s.quantity})`).join(", "),
          pickupRequired: b.pickupRequired ? "Yes" : "No",
          notes: b.customerNotes || "-",
        }))

        setOrders(formattedOrders)

        const completedEarnings = bookings
          .filter((b) => b.status === "completed")
          .reduce((acc, b) => acc + b.totalAmount, 0)

        setTodayEarnings(completedEarnings)
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err)
        setError(err.response?.data?.message || "Failed to load dashboard data.")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, []) // Empty dependency array to run once on mount

  const handleEditOrder = (order) => {
    setSelectedOrder(order)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedOrder(null)
    // Re-fetch orders after modal closes to reflect any updates
    // This will be handled by the useEffect, but can be explicitly called if needed
    // fetchData(); // Consider if this is necessary or if the modal's onUpdate handles it
  }

  const handleUpdateOrderSuccess = () => {
    // Trigger a re-fetch of all data after an order is updated
    // This ensures the dashboard reflects the latest status and earnings
    const token = localStorage.getItem("token")
    if (token) {
      // Re-fetch all data
      axios
        .get(`${API_BASE_URL}/auth/profile`, { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => setProfile(res.data.data.user))
        .catch((err) => console.error("Failed to re-fetch profile:", err))

      axios
        .get(`${API_BASE_URL}/bookings?status=pending`, { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => setRequestsCount(res.data.data.bookings?.length || 0))
        .catch((err) => console.error("Failed to re-fetch requests count:", err))

      axios
        .get(`${API_BASE_URL}/bookings?status=accepted,in_progress,completed,cancelled`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          const bookings = res.data.data.bookings || []
          const formattedOrders = bookings.map((b) => ({
            _id: b._id,
            id: `ORD-${b._id.slice(-6).toUpperCase()}`,
            customerName: `${b.customerId.firstName} ${b.customerId.lastName}`,
            contact: b.customerId.phone,
            receivedDate: new Date(b.createdAt).toLocaleDateString(),
            deliveryDate: b.deliveryDate ? new Date(b.deliveryDate).toLocaleDateString() : "-",
            amount: b.totalAmount,
            status: b.status || "pending",
            services: b.services?.map((s) => `${s.name} (x${s.quantity})`).join(", "),
            pickupRequired: b.pickupRequired ? "Yes" : "No",
            notes: b.customerNotes || "-",
          }))
          setOrders(formattedOrders)
          const completedEarnings = bookings
            .filter((b) => b.status === "completed")
            .reduce((acc, b) => acc + b.totalAmount, 0)
          setTodayEarnings(completedEarnings)
        })
        .catch((err) => console.error("Failed to re-fetch bookings:", err))
    }
  }

  const handleRequestsClick = () => setShowRequests(true)
  const handleCloseRequests = () => setShowRequests(false)

  const handleProfileClick = () => {
    setShowRequests(false)
    setShowProfilePopup(true)
    setIsModalOpen(false)
    setSelectedOrder(null)
  }

  if (loading) {
    return (
      <div className="mobile-vendor-dashboard-vdm">
        <div className="mobile-header-vdm" style={{ display: "flex", alignItems: "center", padding: "10px" }}>
  <button
    onClick={() => navigate(-1)}
    style={{
      background: "transparent",
      border: "none",
      cursor: "pointer",
      marginRight: "10px",
      display: "flex",
      alignItems: "center",
    }}
    aria-label="Go Back"
  >
    <ArrowLeft size={24} color="#000" />
  </button>
  <h1
    className="page-title-vdm"
    onClick={() => navigate("/")}
    style={{ cursor: "pointer", margin: 0 , fontFamily: "Inter" , color:"#d81b60" }}
  >
    Tailorix
  </h1>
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
          <p>Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mobile-vendor-dashboard-vdm">
        <div className="mobile-header-vdm" style={{ display: "flex", alignItems: "center", padding: "10px" }}>
  <button
    onClick={() => navigate(-1)}
    style={{
      background: "transparent",
      border: "none",
      cursor: "pointer",
      marginRight: "10px",
      display: "flex",
      alignItems: "center",
    }}
    aria-label="Go Back"
  >
    <ArrowLeft size={24} color="#000" />
  </button>
  <h1
    className="page-title-vdm"
    onClick={() => navigate("/")}
    style={{ cursor: "pointer", margin: 0, fontFamily: "Inter" , color:"#d81b60" }}
  >
    Tailorix
  </h1>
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
            onClick={() => window.location.reload()}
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
    <div className="mobile-vendor-dashboard-vdm">
      {showRequests ? (
        <MobileRequestsComponent onClose={handleCloseRequests} />
      ) : showProfilePopup ? (
        <MobileTailorProfilePopup
          onClose={() => setShowProfilePopup(false)}
          userProfile={profile}
          fetchUserProfile={handleUpdateOrderSuccess}
        />
      ) : (
        <>
          {/* Header */}
          <div className="mobile-header-vdm" style={{ display: "flex", alignItems: "center", padding: "10px" }}>
  <button
    onClick={() => navigate(-1)}
    style={{
      background: "transparent",
      border: "none",
      cursor: "pointer",
      marginRight: "10px",
      display: "flex",
      alignItems: "center",
    }}
    aria-label="Go Back"
  >
    <ArrowLeft size={24} color="#000" />
  </button>
  <h1
    className="page-title-vdm"
    onClick={() => navigate("/")}
    style={{ cursor: "pointer", margin: 0 , fontFamily: "Inter" , color:"#d81b60"}}
  >
    Tailorix
  </h1>
</div>

          {/* Earnings Section */}
          <div className="earnings-section-vdm">
            <div className="current-earnings-vdm">
              <div className="earnings-item-vdm">
                <span className="earnings-label-vdm">Today's Earning</span>
                <span className="earnings-amount-vdm">₹{todayEarnings}</span>
              </div>
              <div className="orders-item-vdm">
                <span className="orders-label-vdm">Total Orders</span>
                <span className="orders-count-vdm">{orders.length}</span>
              </div>
            </div>
          </div>

          {/* Monthly Summary Cards - Placeholder, as desktop doesn't have this directly from API */}
          <div className="monthly-summary-vdm">
            <div className="summary-card-vdm">
              <div className="month-label-vdm">July Month</div>
              <div className="month-amount-vdm">₹0</div>
              <div className="month-orders-vdm">0</div>
              <div className="month-orders-label-vdm">Total Orders</div>
            </div>
            <div className="summary-card-vdm">
              <div className="month-label-vdm">August Month</div>
              <div className="month-amount-vdm">₹0</div>
              <div className="month-orders-vdm">0</div>
              <div className="month-orders-label-vdm">Total Orders</div>
            </div>
          </div>

          {/* Orders Section */}
          <div className="orders-section-vdm">
            <div className="orders-header-vdm">
              <h2 className="orders-title-vdm">Orders</h2>
              <button
        className="filter-button-vdm"
        onClick={() => navigate(0)}
      >
        Reload
      </button>
            </div>

            <div className="orders-list-vdm">
              {orders.length === 0 ? (
                <div style={{ textAlign: "center", padding: "32px 0", fontSize: "18px" }}>No Running Orders</div>
              ) : (
                orders.map((order) => (
                  <div key={order._id} className="order-item-vdm">
                    <div className="order-info-vdm">
                      <span className="order-id-vdm">{order.id}</span>
                      <span className="customer-name-vdm">{order.customerName}</span>
                    </div>
                    <button className="edit-button-vdm" onClick={() => handleEditOrder(order)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Order Edit Modal */}
          {isModalOpen && selectedOrder && (
            <MobileOrderEditModal
              order={selectedOrder}
              onClose={handleCloseModal}
              onUpdateSuccess={handleUpdateOrderSuccess} // Pass callback
            />
          )}
        </>
      )}
      <MobileDashboardBottomNav
        activeTab={showRequests ? "requests" : undefined}
        onHomeClick={() => {
          setShowRequests(false)
          setShowProfilePopup(false)
          setIsModalOpen(false)
          setSelectedOrder(null)
          navigate("/vd")
        }}
        onRequestsClick={handleRequestsClick}
        onProfileClick={handleProfileClick}
      />
    </div>
  )
}

const MobileOrderEditModal = ({ order, onClose, onUpdateSuccess }) => {
  const [orderStatus, setOrderStatus] = useState(order.status)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  // Map backend statuses to display names for the dropdown, matching desktop's editable statuses
  const statusDisplayMap = {
    accepted: "Accepted",
    in_progress: "Preparing",
    completed: "Completed",
    cancelled: "Cancelled",
    // Include other backend statuses if they might be received but not editable
    pending: "Pending",
    confirmed: "Confirmed",
    picked_up: "Picked Up",
    ready: "Ready",
  }

  // Map display names back to backend statuses for the API call, strictly for editable options
  const mapStatusToBackend = {
    Accepted: "accepted",
    Preparing: "in_progress",
    Completed: "completed",
    Cancelled: "cancelled",
  }

  // Use only the supported display names for the select options
  const statusOptions = ["Accepted", "Preparing", "Completed", "Cancelled"]

  // Initialize orderStatus with the display name corresponding to the current backend status
  useEffect(() => {
    setOrderStatus(statusDisplayMap[order.status] || order.status)
  }, [order.status])

  const handleUpdateStatus = async () => {
    const statusForBackend = mapStatusToBackend[orderStatus] // Get the backend value from the display value

    if (!statusForBackend) {
      setMessage("Invalid status selected or status not supported for direct update.")
      return
    }

    setLoading(true)
    setMessage("")
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        setMessage("Authentication token not found. Please log in.")
        setLoading(false)
        return
      }

      // Use the actual _id for the API call and the specific status endpoint
      const res = await axios.put(
        `${API_BASE_URL}/bookings/${order._id}/status`, // Correct endpoint
        { status: statusForBackend }, // Send the mapped backend status
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      )

      if (res.data.success) {
        setMessage("Order status updated successfully!")
        onUpdateSuccess() // Trigger re-fetch in parent
        setTimeout(() => {
          onClose() // Close modal after success message
        }, 1500)
      } else {
        setMessage(res.data.message || "Failed to update order status.")
      }
    } catch (err) {
      console.error("Error updating order status:", err)
      setMessage(err.response?.data?.message || "Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div className="mobile-modal-overlay-vdm" onClick={handleOverlayClick}>
      <div className="mobile-modal-container-vdm">
        <div className="mobile-modal-content-vdm">
          {/* Modal Header */}
          <div className="mobile-modal-header-vdm">
            <h2 className="mobile-modal-title-vdm">Order No: {order.id}</h2>
          </div>

          {/* Order Details */}
          <div className="mobile-order-details-vdm">
            {message && (
              <div
                style={{
                  color: message.includes("success") ? "green" : "red",
                  marginBottom: "10px",
                  textAlign: "center",
                }}
              >
                {message}
              </div>
            )}
            <div className="mobile-detail-row-vdm">
              <span className="mobile-detail-label-vdm">Name</span>
              <span className="mobile-detail-value-vdm">{order.customerName}</span>
            </div>

            <div className="mobile-detail-row-vdm">
              <span className="mobile-detail-label-vdm">Contact</span>
              <span className="mobile-detail-value-vdm">{order.contact}</span>
            </div>

            <div className="mobile-detail-row-vdm">
              <span className="mobile-detail-label-vdm">Received Date</span>
              <span className="mobile-detail-value-vdm">{order.receivedDate}</span>
            </div>

            <div className="mobile-detail-row-vdm">
              <span className="mobile-detail-label-vdm">Delivery Date</span>
              <span className="mobile-detail-value-vdm">{order.deliveryDate}</span>
            </div>

            <div className="mobile-detail-row-vdm">
              <span className="mobile-detail-label-vdm">Order Amount</span>
              <span className="mobile-detail-value-vdm">₹{order.amount}</span>
            </div>

            <div className="mobile-detail-row-vdm">
              <span className="mobile-detail-label-vdm">Order Status</span>
              <div className="mobile-status-select-container-vdm">
                <select
                  value={orderStatus}
                  onChange={(e) => setOrderStatus(e.target.value)}
                  className="mobile-status-select-vdm"
                  disabled={loading}
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <div className="mobile-select-arrow-vdm">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6,9 12,15 18,9" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Update Button */}
          <div className="mobile-modal-footer-vdm">
            <button className="mobile-update-button-vdm" onClick={handleUpdateStatus} disabled={loading}>
              {loading ? "Updating..." : "Update status"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MobileVendorDashboard
