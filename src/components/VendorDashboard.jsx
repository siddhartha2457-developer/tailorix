"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import "./VendorDashboard.css"
import VendorNavbar from "./VendorNavbar"
import RequestsModal from "./RequestsModal"
import OrderEditModal from "./OrderEditModal"
import TailorProfilePopup from "./TailorProfilePopup"

// Helper function to get main image from work photos
const getMainImageFromWorkPhotos = (workPhotos, fallbackImg) => {
  if (workPhotos && workPhotos.length > 0) {
    const photoPath = workPhotos[0]
    const cleanPath = photoPath.replace(/^\/+/, "")
    return `https://dashboard.tailorix.in/${cleanPath}`
  }
  return fallbackImg
}

const VendorDashboard = () => {
  const navigate = useNavigate()
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)
  const [isRequestsModalOpen, setIsRequestsModalOpen] = useState(false)
  const [orders, setOrders] = useState([])
  const [expandedOrderId, setExpandedOrderId] = useState(null)
  const [todayEarnings, setTodayEarnings] = useState(0)
  const [requestsCount, setRequestsCount] = useState(0)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showTailorProfile, setShowTailorProfile] = useState(false)

  const toggleOrderDetails = (id) => {
    setExpandedOrderId((prev) => (prev === id ? null : id))
  }

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token")
      const res = await axios.get("https://dashboard.tailorix.in/api/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      setProfile(res.data.data.user)
    } catch (err) {
      console.error("Failed to fetch profile:", err)
    }
  }

  const fetchRequestsCount = async () => {
    try {
      const token = localStorage.getItem("token")
      const res = await axios.get("https://dashboard.tailorix.in/api/bookings?status=pending", {
        headers: { Authorization: `Bearer ${token}` },
      })
      const pending = res.data.data.bookings || []
      setRequestsCount(pending.length)
    } catch (error) {
      console.error("Failed to fetch requests count", error)
    }
  }

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await axios.get(
        "https://dashboard.tailorix.in/api/bookings?status=accepted,in_progress,completed,cancelled",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )

      const bookings = response.data.data.bookings

      const formatted = bookings.map((b) => ({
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

      setOrders(formatted)

      const completedEarnings = bookings
        .filter((b) => b.status === "completed")
        .reduce((acc, b) => acc + b.totalAmount, 0)

      setTodayEarnings(completedEarnings)
    } catch (error) {
      console.error("Failed to fetch bookings:", error)
    }
  }

  useEffect(() => {
    fetchRequestsCount()
    fetchBookings()
    fetchProfile()
  }, [])

  const handleEditOrder = (order) => {
    setSelectedOrder(order)
    setIsOrderModalOpen(true)
  }

  const handleCloseOrderModal = () => {
    setIsOrderModalOpen(false)
    setSelectedOrder(null)
  }

  const handleUpdateOrder = (updatedOrder) => {
    setOrders((prevOrders) => prevOrders.map((order) => (order.id === updatedOrder.id ? updatedOrder : order)))
    setIsOrderModalOpen(false)
    setSelectedOrder(null)
  }

  const handleNewRequestsClick = () => {
    setIsRequestsModalOpen(true)
  }

  const handleCloseRequestsModal = () => {
    setIsRequestsModalOpen(false)
  }

  const handleProfileIconClick = () => {
    setShowTailorProfile(true)
  }

  return (
    <>
      <VendorNavbar onNewRequestsClick={handleNewRequestsClick} requestCount={requestsCount} />
      <div className="vendor-dashboard-vd">
        <div className="dashboard-container-vd">
          <div className="dashboard-main-panel-vd">
            <div className="dashboard-header-vd">
              <div className="earnings-section-vd">
                <span className="earnings-label-vd">Today's Earning:</span>
                <span className="earnings-amount-vd">₹{todayEarnings}</span>
              </div>
              <div className="orders-section-vd">
                <span className="orders-label-vd">Today's Orders:</span>
                <span className="orders-count-vd">{orders.length}</span>
              </div>
              <button
        className="filter-button-vdm"
        onClick={() => navigate(0)}
        style={{ marginLeft: "10px", padding: "5px 10px", backgroundColor: "black", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
      >
        Reload
      </button>
            </div>

            <div className="orders-table-container-vd">
              <div className="table-header-vd">
                <div className="header-cell-vd">Order.no</div>
                <div className="header-cell-vd">Customer Name</div>
                <div className="header-cell-vd">Contact</div>
                <div className="header-cell-vd">Received</div>
                <div className="header-cell-vd">Amount</div>
                <div className="header-cell-vd">Status</div>
                <div className="header-cell-vd">Edit Status</div>
                <div className="header-cell-vd">Details</div>
              </div>

              <div className="table-body-vd">
                {orders.map((order, index) => (
                  <div key={index}>
                    <div className="table-row-vd">
                      <div className="table-cell-vd">{order.id}</div>
                      <div className="table-cell-vd">{order.customerName}</div>
                      <div className="table-cell-vd">{order.contact}</div>
                      <div className="table-cell-vd">{order.receivedDate}</div>
                      <div className="table-cell-vd">{order.amount}</div>
                      <div className="table-cell-vd">{order.status}</div>
                      <div className="table-cell-vd action-cell-vd">
                        <button className="action-button-vd" onClick={() => handleEditOrder(order)}>
                          Edit
                        </button>
                      </div>
                      <div className="table-cell-vd action-cell-vd">
                        <button className="action-button-vd" onClick={() => toggleOrderDetails(order.id)}>
                          {expandedOrderId === order.id ? "Hide" : "View"} Details
                        </button>
                      </div>
                    </div>

                    {expandedOrderId === order.id && (
                      <div className="table-row-vd expanded-details-row">
                        <div
                          className="table-cell-vd"
                          colSpan={8}
                          style={{ gridColumn: "1 / -1", paddingLeft: "40px" }}
                        >
                          <strong>Services:</strong> {order.services}
                          <br />
                          <strong>Pickup Required:</strong> {order.pickupRequired}
                          <br />
                          <strong>Customer Notes:</strong> {order.notes}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="business-info-panel-vd">
            <div className="business-card-vd">
              <div className="profile-image-container-vd">
                <img
                  src={
                    getMainImageFromWorkPhotos(
                      profile?.workPhotos,
                      "placetail.jpg",
                    ) || "/placetail.jpg"
                  }
                  alt="Tailor Profile"
                  className="profile-image-vd"
                  crossOrigin="anonymous"
                  onError={(e) =>
                    (e.target.src =
                      "placetail.jpg")
                  }
                />
                <div className="profile-icon-vd" onClick={handleProfileIconClick} style={{ cursor: "pointer" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
              </div>

              <h3 className="business-name-vd">{profile?.shopName || "Tailor Shop"}</h3>
              <p className="owner-name-vd">{profile ? `${profile.firstName} ${profile.lastName}` : "Tailor Name"}</p>
              <div className="address-section-vd">
                <h4 className="section-title-vd">Address</h4>
                <p className="address-text-vd">
                  {profile?.businessAddress
                    ? `${profile.businessAddress.street || ""}, ${
                        profile.businessAddress.landmark ? profile.businessAddress.landmark + ", " : ""
                      }${profile.businessAddress.city || ""}, ${profile.businessAddress.state || ""} - ${
                        profile.businessAddress.pincode || ""
                      }`
                    : "N/A"}
                </p>
              </div>
              <div className="contact-section-vd">
                <h4 className="section-title-vd">Contact</h4>
                <p className="contact-text-vd">{profile?.phone || "N/A"}</p>
              </div>
            </div>
          </div>
        </div>

        {isOrderModalOpen && selectedOrder && (
          <OrderEditModal order={selectedOrder} onClose={handleCloseOrderModal} onUpdate={handleUpdateOrder} />
        )}

        <RequestsModal
          isOpen={isRequestsModalOpen}
          onClose={handleCloseRequestsModal}
          onAcceptRequest={(acceptedBooking) => setOrders((prev) => [...prev, acceptedBooking])}
        />
        {showTailorProfile && <TailorProfilePopup onClose={() => setShowTailorProfile(false)} />}
      </div>
    </>
  )
}

export default VendorDashboard
