"use client"

import { useState } from "react"
import { useUsersData } from "../hooks/useAdminData"
import "./AdminCustomersPage.css"

const AdminCustomersContent = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState({
    role: "customer",
    page: 1,
    limit: 15,
    search: "",
  })

  const { data, loading, error, refetch, updateUserStatus, deleteUser } = useUsersData(filters)
  const { users: customers = [], pagination = {} } = data

  const handleToggleActive = async (customerId, currentStatus) => {
    const success = await updateUserStatus(customerId, !currentStatus)
    if (success) {
      console.log("Customer status updated successfully")
    }
  }

  const handleDeleteCustomer = async (customerId) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      const success = await deleteUser(customerId)
      if (success) {
        console.log("Customer deleted successfully")
      }
    }
  }

  const handleSearch = () => {
    setFilters((prev) => ({
      ...prev,
      search: searchQuery,
      page: 1,
    }))
  }

  const handlePageChange = (newPage) => {
    setFilters((prev) => ({
      ...prev,
      page: newPage,
    }))
  }

  // Calculate stats
  const totalCustomers = pagination.total || 0
  const activeCustomers = customers.filter((customer) => customer.isActive).length
  const blockedCustomers = customers.filter((customer) => !customer.isActive).length

  // Get blocked customers for the right section
  const blockedCustomersList = customers.filter((customer) => !customer.isActive).slice(0, 7)

  if (loading && customers.length === 0) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <div>Loading customers data...</div>
      </div>
    )
  }

  return (
    <>
      {/* Top Search Bar */}
      <div className="search-header-acp">
        <div className="search-container-acp">
          <div className="search-input-wrapper-acp">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="search-icon-acp"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search customers by name, email, or ID"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              className="search-input-acp"
            />
          </div>
          <button className="search-button-acp" onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div
          style={{
            background: "#fee",
            color: "#c33",
            padding: "10px 20px",
            margin: "10px 20px",
            borderRadius: "8px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p>Error: {error}</p>
          <button
            onClick={refetch}
            style={{
              background: "#e91e63",
              color: "white",
              border: "none",
              padding: "5px 15px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Retry
          </button>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="content-grid-acp">
        {/* Left Side - Customers Table */}
        <div className="customers-table-section-acp">
          <div className="customers-table-acp">
            <div className="table-header-acp">
              <span>All Customers</span>
              <span>Customer ID</span>
              <span>Email</span>
              <span>Phone</span>
              <span>Orders</span>
              <span>Status</span>
              <span>Actions</span>
            </div>
            <div className="table-body-acp">
              {customers.map((customer) => (
                <div key={customer._id} className="table-row-acp">
                  <div className="customer-info-acp">
                    {/* <div className="customer-empty-avatar-acp"></div>  */}
                    {/* New empty avatar div */}
                    <div className="customer-details-acp">
                      <span className="customer-name-acp">{`${customer.firstName} ${customer.lastName}`}</span>
                    </div>
                  </div>
                  <span className="customer-id-acp">#{customer._id.slice(-4)}</span>{" "}
                  {/* Customer ID as separate column */}
                  <span className="customer-email-acp">{customer.email}</span>
                  <span className="customer-phone-acp">{customer.phone || "N/A"}</span>
                  <span className="customer-orders-acp">{customer.totalOrders || 0}</span>
                  <div className="status-container-acp">
                    <span className={`status-badge-acp ${customer.isActive ? "active" : "blocked"}`}>
                      {customer.isActive ? "Active" : "Blocked"}
                    </span>
                  </div>
                  <div className="actions-container-acp">
                    <label className="toggle-switch-acp">
                      <input
                        type="checkbox"
                        checked={customer.isActive}
                        onChange={() => handleToggleActive(customer._id, customer.isActive)}
                      />
                      <span className="toggle-slider-acp"></span>
                    </label>
                    <button
                      className="delete-button-acp"
                      onClick={() => handleDeleteCustomer(customer._id)}
                      title="Delete Customer"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3,6 5,6 21,6" />
                        <path d="m19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2" />
                        <line x1="10" y1="11" x2="10" y2="17" />
                        <line x1="14" y1="11" x2="14" y2="17" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
              {customers.length === 0 && !loading && (
                <div style={{ padding: "20px", textAlign: "center", color: "#666" }}>No customers found</div>
              )}
            </div>
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="pagination-container-acp">
              <button
                onClick={() => handlePageChange(pagination.current - 1)}
                disabled={pagination.current === 1}
                className="pagination-button-acp"
              >
                Previous
              </button>
              <span className="pagination-info-acp">
                Page {pagination.current} of {pagination.pages}
              </span>
              <button
                onClick={() => handlePageChange(pagination.current + 1)}
                disabled={pagination.current === pagination.pages}
                className="pagination-button-acp"
              >
                Next
              </button>
            </div>
          )}
        </div>

        {/* Right Side - Cards and Blocked Customers */}
        <div className="right-section-acp">
          {/* Stats Cards */}
          <div className="customers-stats-acp">
            <div className="stat-card-acp active">
              <div className="stat-label-acp">New Customers</div>
              <div className="stat-number-acp">+{activeCustomers}</div>
            </div>
            <div className="stat-card-acp blocked">
              <div className="stat-label-acp">Blocked Customers</div>
              <div className="stat-number-acp">{blockedCustomers}</div>
            </div>
          </div>

          {/* Blocked Customers List */}
          <div className="blocked-customers-section-acp">
            <div className="blocked-section-header-acp">
              <h3>Blocked Customers</h3>
            </div>
            <div className="blocked-customers-list-acp">
              {blockedCustomersList.map((customer) => (
                <div key={customer._id} className="blocked-customer-item-acp">
                  <div className="blocked-customer-info-acp">
                    <img
                      src={customer.profileImage || "/placeholder.svg?height=32&width=32"}
                      alt={customer.firstName}
                      className="blocked-customer-avatar-acp"
                      crossOrigin="anonymous"
                      onError={(e) => {
                        e.target.src = "/placeholder.svg?height=32&width=32"
                      }}
                    />
                    <span className="blocked-customer-name-acp">{`${customer.firstName} ${customer.lastName}`}</span>
                  </div>
                  <span className="blocked-customer-id-acp">#{customer._id.slice(-4)}</span>
                  <label className="toggle-switch-acp">
                    <input
                      type="checkbox"
                      checked={customer.isActive}
                      onChange={() => handleToggleActive(customer._id, customer.isActive)}
                    />
                    <span className="toggle-slider-acp"></span>
                  </label>
                  <button
                    className="delete-button-acp"
                    onClick={() => handleDeleteCustomer(customer._id)}
                    title="Delete Customer"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3,6 5,6 21,6" />
                      <path d="m19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2" />
                      <line x1="10" y1="11" x2="10" y2="17" />
                      <line x1="14" y1="11" x2="14" y2="17" />
                    </svg>
                  </button>
                </div>
              ))}
              {blockedCustomersList.length === 0 && (
                <div style={{ padding: "20px", textAlign: "center", color: "#666" }}>No blocked customers</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminCustomersContent
