"use client"

import { useState, useEffect } from "react"
import { useDashboardData } from "../hooks/useAdminData"
import "./AdminDashboard.css"
import adminApi from "../services/adminApi"

const AdminDashboardContent = () => {
  // const [selectedMonth, setSelectedMonth] = useState("June")
 

  const [selectedYear, setSelectedYear] = useState(2025)
  const { data: dashboardData, loading, error, refetch } = useDashboardData()
    const [verifiedTailors, setVerifiedTailors] = useState([])


      useEffect(() => {
    const loadVerifiedTailors = async () => {
      try {
        const tailors = await adminApi.getVerifiedTailors()
        setVerifiedTailors(tailors)
      } catch (err) {
        console.error("Failed to fetch verified tailors", err)
      }
    }
    loadVerifiedTailors()
  }, [])
  

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sep", "Oct", "Nov", "Dec"]
   const [selectedMonth, setSelectedMonth] = useState(months[new Date().getMonth()]);

  const handleYearChange = (direction) => {
    setSelectedYear((prev) => (direction === "next" ? prev + 1 : prev - 1))
  }



  if (loading) {
    return (
      <div className="loading-container" style={{ padding: "40px", textAlign: "center" }}>
        <div className="loading-spinner">Loading dashboard data...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error-container" style={{ padding: "40px", textAlign: "center" }}>
        <div className="error-message">
          <p>Failed to load dashboard data: {error}</p>
          <button
            onClick={refetch}
            className="retry-button"
            style={{
              background: "#e91e63",
              color: "white",
              border: "none",
              padding: "10px 20px",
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

  const stats = dashboardData?.stats || {}
  const recentBookings = dashboardData?.recentBookings || []
  const recentUsers = dashboardData?.recentUsers || []



  return (
    <>
      {/* Top Header */}
      <div className="admin-header">
        <div className="month-selector">
          {months.map((month) => (
            <button
              key={month}
              className={`month-btn ${selectedMonth === month ? "active" : ""}`}
              onClick={() => setSelectedMonth(month)}
            >
              {month}
            </button>
          ))}
        </div>
        <div className="header-right">
          <div className="year-selector">
            <button className="year-nav-btn" onClick={() => handleYearChange("prev")}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15,18 9,12 15,6"></polyline>
              </svg>
            </button>
            <span className="year-text">{selectedYear}</span>
            <button className="year-nav-btn" onClick={() => handleYearChange("next")}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9,6 15,12 9,18"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="dashboard-cards">
        <div className="dashboard-card earnings-card">
          <h3 className="card-title">{selectedMonth} Earnings</h3>


          <div className="card-amount">₹{(stats.monthlyRevenue || 0).toLocaleString()}</div>
          <div className="card-subtitle">Total Subscriptions: {stats.activeTailors || 0}</div>
        </div>
        <div className="dashboard-card">
          <h3 className="card-title">Total Tailors</h3>
          <div className="card-amount">{(stats.totalTailors || 0).toLocaleString()}</div>
          <div className="card-months">
            <span>June</span>
            <span>July</span>
            <span className="active">Aug</span>
          </div>
        </div>
        <div className="dashboard-card">
          <h3 className="card-title">Total Verified</h3>
          <div className="card-amount">{stats.activeTailors || 0}</div>
          <div className="card-months">
            <span>June</span>
            <span>July</span>
            <span className="active">Aug</span>
          </div>
        </div>
        <div className="dashboard-card">
          <h3 className="card-title">Verification Requests</h3>
          <div className="card-amount">+{stats.pendingBookings || 0}</div>
          <div className="card-subtitle">Pending Request for document verifications</div>
        </div>
        <div className="dashboard-card blocked-card">
          <h3 className="card-title">Blocked Tailors</h3>
          <div className="card-amount">{!stats.activeTailors}</div>
          <div className="card-subtitle">Check Blocked Tailors here</div>
        </div>
      </div>

      {/* Data Tables */}
      <div className="dashboard-tables">
        {/* Customers Table */}
        <div className="data-table">
          <div className="table-header-ad">
            <span>Customers</span>
            <span>Vendor ID</span>
            <span>Orders</span>
            <span>Ratings</span>
            <span>Reviews</span>
            {/* <span>Active Non-active</span> */}
          </div>
          <div className="table-body">
            {recentUsers
              .filter((user) => user.role === "customer")
              .slice(0, 7)
              .map((customer) => (
                <div key={customer._id} className="table-row-ad">
                  <div className="user-info">
                    {/* <img src="/placeholder.svg?height=40&width=40" alt={customer.firstName} className="user-avatar" /> */}
                    <span className="user-name">
                      {customer.firstName} {customer.lastName}
                    </span>
                  </div>
                  <span className="vendor-id">#{customer._id.slice(-4)}</span>
                  <span className="orders">{customer.totalOrders || Math.floor(Math.random() * 50)}</span>
                  <span className="rating">{(customer.rating?.average || 4 + Math.random()).toFixed(1)}</span>
                  <span className="reviews">{customer.rating?.count || Math.floor(Math.random() * 100)}</span>
                  {/* <div className="toggle-container">
                    <label className="toggle-switch">
                      <input type="checkbox" checked={customer.isActive} readOnly />
                      <span className="toggle-slider"></span>
                    </label>
                    <span className={`status-label ${customer.isActive ? "active" : "blocked"}`}>
                      {customer.isActive ? "Active" : "Blocked"}
                    </span>
                  </div> */}
                </div>
              ))}
            {recentUsers.filter((user) => user.role === "customer").length === 0 && (
              <div style={{ padding: "20px", textAlign: "center", color: "#666" }}>No customers found</div>
            )}
          </div>
        </div>

        {/* Verified Tailors Table */}
        <div className="data-table">
  <div className="table-header-ad">
    <span>Verified Tailors</span>
    <span>Vendor ID</span>
    <span>Plan</span>
    <span>Email</span>
  </div>
  <div className="table-body">
    {verifiedTailors.length > 0 ? (
      verifiedTailors.map((tailor) => (
        <div className="table-row-ad" key={tailor.id}>
          <div className="user-info">
            {/* <img src={tailor.avatar} alt={tailor.name} className="user-avatar" /> */}
            <span className="user-name">{tailor.businessName || tailor.name}</span>
            
          </div>
          <span className="vendor-id">#{tailor.id.slice(-4)}</span>
          <span className="orders">{tailor.plan}</span>
          <span className="reviews">{tailor.email}</span>
        </div>
      ))
    ) : (
      <div style={{ padding: "20px", textAlign: "center", color: "#777" }}>
        No verified tailors found
      </div>
    )}
  </div>
</div>

      </div>
    </>
  )
}

export default AdminDashboardContent
