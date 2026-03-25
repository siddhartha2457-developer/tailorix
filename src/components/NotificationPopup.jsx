"use client"

import { useState, useEffect } from "react"
import "./NotificationPopup.css"

const NotificationPopup = ({ isOpen, onClose }) => {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const API_BASE_URL = "https://dashboard.tailorix.in/api"

  // Helper function to get time ago
  const getTimeAgo = (date) => {
    const now = new Date()
    const notificationDate = new Date(date)
    const diffInMinutes = Math.floor((now - notificationDate) / (1000 * 60))

    if (diffInMinutes < 1) return "Just now"
    if (diffInMinutes < 60) return `${diffInMinutes} mins ago`

    const diffInHours = Math.floor(diffInMinutes / 60)
    if (diffInHours < 24) return `${diffInHours} hours ago`

    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays} days ago`

    return notificationDate.toLocaleDateString()
  }

  // Helper function to check if date is within last 5 days
  const isWithinLast5Days = (date) => {
    const now = new Date()
    const fiveDaysAgo = new Date(now.getTime() - 25 * 24 * 60 * 60 * 1000)
    return new Date(date) >= fiveDaysAgo
  }

  const fetchAllNotifications = async () => {
    setLoading(true)
    setError(null)
    const allNotifications = []

    try {
      const token = localStorage.getItem("adminToken")
      if (!token) {
        setError("Authentication required. Please log in as an admin.")
        setLoading(false)
        return
      }

      const headers = { Authorization: `Bearer ${token}` }

      // Fetch data from multiple endpoints
      const [contactsRes, tailorsRes, customersRes, paymentsRes] = await Promise.all([
        fetch(`${API_BASE_URL}/contact`, { headers }).catch((e) => {
          console.error("Fetch error for contacts:", e)
          return { ok: false, status: 0, error: e.message }
        }),
        fetch(`${API_BASE_URL}/admin/users?role=tailor`, { headers }).catch((e) => {
          console.error("Fetch error for tailors:", e)
          return { ok: false, status: 0, error: e.message }
        }),
        fetch(`${API_BASE_URL}/admin/users?role=customer`, { headers }).catch((e) => {
          console.error("Fetch error for customers:", e)
          return { ok: false, status: 0, error: e.message }
        }),
        fetch(`${API_BASE_URL}/admin/payments`, { headers }).catch((e) => {
          console.error("Fetch error for payments:", e)
          return { ok: false, status: 0, error: e.message }
        }),
      ])

      // Process contact queries
      if (contactsRes.ok) {
        const contactsData = await contactsRes.json()
        console.log("Raw contacts data:", contactsData) // Log raw data for debugging
        // Correctly access the 'contacts' array within the 'data' object
        if (contactsData.success && Array.isArray(contactsData.data?.contacts)) {
          const recentContacts = contactsData.data.contacts
            .filter((contact) => isWithinLast5Days(contact.createdAt))
            .map((contact) => ({
              id: `contact-${contact._id}`,
              type: "contact",
              title: "New Contact Query",
              message: `${contact.name} sent a message: "${contact.subject}"`,
              email: contact.email,
              priority: contact.priority || "medium",
              status: contact.status || "new",
              timestamp: contact.createdAt,
              icon: "message",
              color: "#e91e63",
            }))
          allNotifications.push(...recentContacts)
          console.log(`Processed ${recentContacts.length} recent contacts.`)
        } else {
          console.warn("Contact data not in expected format or success is false:", contactsData)
        }
      } else {
        console.error(
          `Failed to fetch contacts. Status: ${contactsRes.status}. Error: ${contactsRes.error || "Unknown"}`,
        )
      }

      // Process new tailors
      if (tailorsRes.ok) {
        const tailorsData = await tailorsRes.json()
        console.log("Raw tailors data:", tailorsData) // Log raw data for debugging
        // Correctly access the 'users' array within the 'data' object
        if (tailorsData.success && Array.isArray(tailorsData.data?.users)) {
          const recentTailors = tailorsData.data.users
            .filter((tailor) => isWithinLast5Days(tailor.createdAt))
            .map((tailor) => ({
              id: `tailor-${tailor._id}`,
              type: "tailor",
              title: "New Tailor Joined",
              message: `${tailor.businessName || `${tailor.firstName} ${tailor.lastName}`} registered as a tailor`,
              email: tailor.email,
              subscription: tailor.subscription?.planName || "Free",
              status: tailor.isActive ? "active" : "pending",
              timestamp: tailor.createdAt,
              icon: "user-plus",
              color: "#2196f3",
            }))
          allNotifications.push(...recentTailors)
          console.log(`Processed ${recentTailors.length} recent tailors.`)
        } else {
          console.warn("Tailor data not in expected format or success is false:", tailorsData)
        }
      } else {
        console.error(`Failed to fetch tailors. Status: ${tailorsRes.status}. Error: ${tailorsRes.error || "Unknown"}`)
      }

      // Process new customers
      if (customersRes.ok) {
        const customersData = await customersRes.json()
        console.log("Raw customers data:", customersData) // Log raw data for debugging
        // Correctly access the 'users' array within the 'data' object (assuming similar structure to tailors)
        if (customersData.success && Array.isArray(customersData.data?.users)) {
          const recentCustomers = customersData.data.users
            .filter((customer) => isWithinLast5Days(customer.createdAt))
            .map((customer) => ({
              id: `customer-${customer._id}`,
              type: "customer",
              title: "New Customer Registered",
              message: `${customer.firstName} ${customer.lastName} joined the platform`,
              email: customer.email,
              status: "new",
              timestamp: customer.createdAt,
              icon: "user",
              color: "#4caf50",
            }))
          allNotifications.push(...recentCustomers)
          console.log(`Processed ${recentCustomers.length} recent customers.`)
        } else {
          console.warn("Customer data not in expected format or success is false:", customersData)
        }
      } else {
        console.error(
          `Failed to fetch customers. Status: ${customersRes.status}. Error: ${customersRes.error || "Unknown"}`,
        )
      }

      // Process subscription purchases
      if (paymentsRes.ok) {
        const paymentsData = await paymentsRes.json()
        console.log("Raw payments data:", paymentsData) // Log raw data for debugging
        // Correctly access the 'payments' array within the 'data' object
        if (paymentsData.success && Array.isArray(paymentsData.data?.payments)) {
          const recentPayments = paymentsData.data.payments
            .filter((payment) => isWithinLast5Days(payment.createdAt) && payment.status === "success")
            .map((payment) => ({
              id: `payment-${payment._id}`,
              type: "subscription",
              title: "Subscription Purchase",
              message: `${payment.userId?.firstName || payment.metadata?.userName || "User"} purchased ${payment.metadata?.planName || payment.subscriptionPlan?.name || "a plan"}`,
              amount: payment.amount,
              planName: payment.metadata?.planName || payment.subscriptionPlan?.name,
              status: payment.status,
              timestamp: payment.createdAt,
              icon: "credit-card",
              color: "#ff9800",
            }))
          allNotifications.push(...recentPayments)
          console.log(`Processed ${recentPayments.length} recent payments.`)
        } else {
          console.warn("Payment data not in expected format or success is false:", paymentsData)
        }
      } else {
        console.error(
          `Failed to fetch payments. Status: ${paymentsRes.status}. Error: ${paymentsRes.error || "Unknown"}`,
        )
      }

      // Sort by timestamp (newest first) and limit to recent notifications
      const sortedNotifications = allNotifications
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, 20) // Limit to 20 most recent

      setNotifications(sortedNotifications)
    } catch (err) {
      console.error("General error fetching notifications:", err)
      setError("Failed to load notifications. Please check your network connection.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (isOpen) {
      fetchAllNotifications()
    }
  }, [isOpen])

  const getNotificationIcon = (iconType) => {
    switch (iconType) {
      case "message":
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        )
      case "user-plus":
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="8.5" cy="7" r="4" />
            <line x1="20" y1="8" x2="20" y2="14" />
            <line x1="23" y1="11" x2="17" y2="11" />
          </svg>
        )
      case "user":
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        )
      case "credit-card":
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
            <line x1="1" y1="10" x2="23" y2="10" />
          </svg>
        )
      default:
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        )
    }
  }

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div className="notification-popup-overlay-np" onClick={handleOverlayClick}>
      <div className="notification-popup-container-np">
        <div className="notification-popup-content-np">
          {/* Header */}
          <div className="notification-popup-header-np">
            <h2 className="notification-popup-title-np">Recent Activity</h2>
            <span className="notification-count-np">{notifications.length} notifications</span>
          </div>

          {/* Notifications List */}
          <div className="notification-list-np">
            {loading && (
              <div className="notification-loading-np">
                <div className="loading-spinner-np">Loading notifications...</div>
              </div>
            )}

            {error && (
              <div className="notification-error-np">
                <p>{error}</p>
                <button onClick={fetchAllNotifications} className="retry-button-np">
                  Retry
                </button>
              </div>
            )}

            {!loading && notifications.length === 0 && !error && (
              <div className="no-notifications-np">
                <p>No recent notifications</p>
                <span>Check back later for updates</span>
              </div>
            )}

            {notifications.map((notification) => (
              <div key={notification.id} className="notification-item-np modern">
                <div className="notification-icon-np" style={{ backgroundColor: notification.color }}>
                  {getNotificationIcon(notification.icon)}
                </div>

                <div className="notification-content-np">
                  <div className="notification-header-np">
                    <h4 className="notification-title-np">{notification.title}</h4>
                    <span className="notification-time-np">{getTimeAgo(notification.timestamp)}</span>
                  </div>

                  <p className="notification-message-np">{notification.message}</p>

                  {notification.email && <span className="notification-email-np">{notification.email}</span>}

                  {notification.amount && <span className="notification-amount-np">₹{notification.amount}</span>}

                  <div className="notification-meta-np">
                    {notification.status && (
                      <span className={`notification-status-np ${notification.status}`}>{notification.status}</span>
                    )}
                    {notification.priority && notification.type === "contact" && (
                      <span className={`notification-priority-np ${notification.priority}`}>
                        {notification.priority} priority
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotificationPopup
