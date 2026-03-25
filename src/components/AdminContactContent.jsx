"use client"

import { useState, useEffect } from "react"
import "./AdminContactContent.css"

const AdminContactContent = () => {
  const [contacts, setContacts] = useState([])
  const [stats, setStats] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [selectedContact, setSelectedContact] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [modalLoading, setModalLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  // Fetch contacts and stats
  useEffect(() => {
    fetchContacts()
    fetchStats()
  }, [currentPage, statusFilter, priorityFilter, searchQuery])

  const fetchContacts = async () => {
    try {
      setLoading(true)
      const queryParams = new URLSearchParams({
        page: currentPage,
        limit: 10,
        status: statusFilter !== "all" ? statusFilter : "",
        priority: priorityFilter !== "all" ? priorityFilter : "",
        search: searchQuery,
      })

      const response = await fetch(`https://dashboard.tailorix.in/api/contact?${queryParams}`)
      const data = await response.json()

      if (data.success) {
        console.log("Fetched contacts:", data.data.contacts)
        setContacts(data.data.contacts)
        setTotalPages(data.data.totalPages)
      } else {
        setError(data.message)
      }
    } catch (err) {
      console.error("Fetch contacts error:", err)
      setError("Failed to fetch contacts")
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch("https://dashboard.tailorix.in/api/contact/stats")
      const data = await response.json()
      if (data.success) {
        setStats(data.data)
      }
    } catch (err) {
      console.error("Failed to fetch stats:", err)
    }
  }

  const handleStatusUpdate = async (contactId, newStatus) => {
    try {
      console.log("Updating status for contact:", contactId, "to:", newStatus)
      const response = await fetch(`https://dashboard.tailorix.in/api/contact/${contactId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        fetchContacts()
        fetchStats()
        if (selectedContact && selectedContact._id === contactId) {
          setSelectedContact({ ...selectedContact, status: newStatus })
        }
      }
    } catch (err) {
      console.error("Failed to update status:", err)
    }
  }

  const handleDelete = async (contactId) => {
    console.log("Delete function called with ID:", contactId)

    if (!contactId) {
      console.error("No contact ID provided for deletion")
      alert("Error: No contact ID provided")
      return
    }

    if (window.confirm("Are you sure you want to delete this contact?")) {
      try {
        console.log("Deleting contact:", contactId)
        const response = await fetch(`https://dashboard.tailorix.in/api/contact/${contactId}`, {
          method: "DELETE",
        })

        if (response.ok) {
          fetchContacts()
          fetchStats()
          setShowModal(false)
          setSelectedContact(null)
        } else {
          console.error("Delete failed with status:", response.status)
          alert("Failed to delete contact")
        }
      } catch (err) {
        console.error("Failed to delete contact:", err)
        alert("Failed to delete contact")
      }
    }
  }

  const openContactModal = async (contactId) => {
    console.log("=== DEBUG: Opening contact modal ===")
    console.log("Contact ID received:", contactId)
    console.log("Contact ID type:", typeof contactId)

    if (!contactId) {
      console.error("No contact ID provided!")
      alert("Error: No contact ID provided")
      return
    }

    try {
      setModalLoading(true)
      setShowModal(true)
      setSelectedContact(null) // Clear previous selection

      // Find the contact in the current contacts list
      const existingContact = contacts.find((contact) => {
        console.log("Comparing:", contact._id, "with", contactId)
        return contact._id === contactId
      })

      console.log("Found existing contact:", existingContact)

      if (existingContact) {
        console.log("Setting existing contact as selected")
        setSelectedContact(existingContact)
      }

      // Try to fetch full details from API
      console.log("Fetching from API:", `https://dashboard.tailorix.in/api/contact/${contactId}`)
      const response = await fetch(`https://dashboard.tailorix.in/api/contact/${contactId}`)

      console.log("API Response status:", response.status)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      console.log("API Response data:", data)

      if (data.success && data.data) {
        // Check if the data is nested inside a 'contact' property
        const contactData = data.data.contact || data.data
        console.log("Setting API data as selected contact:", contactData)
        setSelectedContact(contactData)
      } else {
        console.warn("API call successful but no data returned")
        if (!existingContact) {
          throw new Error("No contact data available")
        }
      }
    } catch (err) {
      console.error("Error in openContactModal:", err)

      // Try to use existing contact data as fallback
      const fallbackContact = contacts.find((contact) => contact._id === contactId)
      console.log("Fallback contact:", fallbackContact)

      if (fallbackContact) {
        console.log("Using fallback contact")
        setSelectedContact(fallbackContact)
      } else {
        console.error("No fallback contact available")
        alert("Failed to load contact details. Please try again.")
        setShowModal(false)
      }
    } finally {
      setModalLoading(false)
    }
  }

  const closeModal = () => {
    console.log("Closing modal")
    setShowModal(false)
    setSelectedContact(null)
    setModalLoading(false)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "new":
        return "#e91e63"
      case "in-progress":
        return "#ff9800"
      case "resolved":
        return "#4caf50"
      case "closed":
        return "#9e9e9e"
      default:
        return "#666"
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "urgent":
        return "#f44336"
      case "high":
        return "#ff9800"
      case "medium":
        return "#2196f3"
      case "low":
        return "#4caf50"
      default:
        return "#666"
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return "N/A"
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    } catch (err) {
      console.error("Date formatting error:", err)
      return "Invalid Date"
    }
  }

  if (loading && contacts.length === 0) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading contacts...</div>
      </div>
    )
  }

  return (
    <>
      {/* Top Search and Filters */}
      <div className="contact-header-acc">
        <div className="search-container-contact-acc">
          <div className="search-input-wrapper-contact-acc">
            <svg
              className="search-icon-contact-acc"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              className="search-input-contact-acc"
              type="text"
              placeholder="Search by name, email, or subject..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="filters-contact-acc">
            {/* <select
              className="filter-select-contact-acc"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select> */}
            <select
              className="filter-select-contact-acc"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="all">All Priority</option>
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      {/* <div className="contact-stats-acc">
        <div className="stat-card-acc">
          <h3 className="stat-title">Total Contacts</h3>
          <div className="stat-number">{stats.total || 0}</div>
        </div>
        <div className="stat-card-acc new-card-acc">
          <h3 className="stat-title">New Messages</h3>
          <div className="stat-number">{stats.new || 0}</div>
        </div>
        <div className="stat-card-acc progress-card">
          <h3 className="stat-title">In Progress</h3>
          <div className="stat-number">{stats.inProgress || 0}</div>
        </div>
        <div className="stat-card-acc resolved-card">
          <h3 className="stat-title">Resolved</h3>
          <div className="stat-number">{stats.resolved || 0}</div>
        </div>
      </div> */}

      {/* Contacts Table */}
      <div className="contacts-table-section-acc">
        <div className="contacts-table-acc">
          <div className="table-header-contact-acc">
            <span>Contact Info</span>
            <span>Subject</span>
            <span>Priority</span>
            {/* <span>Status</span> */}
            <span>Date</span>
            <span>Actions</span>
          </div>
          <div className="table-body-contact-acc">
            {contacts.map((contact) => {
              return (
                <div key={contact._id} className="table-row-contact-acc">
                  <div className="contact-info-adc">
                    <div className="contact-details-adc">
                      <span className="contact-name">{contact.name || "N/A"}</span>
                      <span className="contact-email">{contact.email || "N/A"}</span>
                      {contact.phone && <span className="contact-phone">{contact.phone}</span>}
                    </div>
                  </div>
                  <span className="contact-subject">{contact.subject || "No subject"}</span>
                  <span className="contact-priority" style={{ color: getPriorityColor(contact.priority) }}>
                    {contact.priority || "medium"}
                  </span>
                  {/* <div className="status-container">
                    <select
                      value={contact.status || "new"}
                      onChange={(e) => handleStatusUpdate(contact._id, e.target.value)}
                      className="status-select"
                      style={{ borderColor: getStatusColor(contact.status) }}
                    >
                      <option value="new">New</option>
                      <option value="in-progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div> */}
                  <span className="contact-date">{formatDate(contact.createdAt)}</span>
                  <div className="contact-actions">
                    <button
                      className="view-btn"
                      onClick={() => {
                        console.log("View button clicked for contact:", contact._id)
                        openContactModal(contact._id)
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(contact._id)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3,6 5,6 21,6" />
                        <path d="m19,6v14a2,2 0 0,1-2,2H7a2,2 0 0,1-2-2V6m3,0V4a2,2 0 0,1,2-2h4a2,2 0 0,1,2,2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination-contact-acc">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="pagination-btn-acc"
            >
              Previous
            </button>
            <span className="pagination-info">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="pagination-btn-acc"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Contact Detail Modal */}
      {showModal && (
        <div className="modal-overlay-acc" onClick={closeModal}>
          <div className="modal-content-acc" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-acc">
              <h2>Contact Details</h2>
              <button className="close-btn" onClick={closeModal}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {modalLoading ? (
              <div className="modal-loading">
                <div className="loading-spinner">Loading contact details...</div>
              </div>
            ) : selectedContact ? (
              <>
                <div className="modal-body-acc">
                  <div className="contact-detail-grid">
                    <div className="detail-item">
                      <label>Name:</label>
                      <span>{selectedContact.name || "N/A"}</span>
                    </div>
                    <div className="detail-item">
                      <label>Email:</label>
                      <span>{selectedContact.email || "N/A"}</span>
                    </div>
                    <div className="detail-item">
                      <label>Phone:</label>
                      <span>{selectedContact.phone || "Not provided"}</span>
                    </div>
                    <div className="detail-item">
                      <label>Subject:</label>
                      <span>{selectedContact.subject || "No subject"}</span>
                    </div>
                    <div className="detail-item">
                      <label>Priority:</label>
                      <span style={{ color: getPriorityColor(selectedContact.priority) }}>
                        {selectedContact.priority || "medium"}
                      </span>
                    </div>
                    {/* <div className="detail-item">
                      <label>Status:</label>
                      <span style={{ color: getStatusColor(selectedContact.status) }}>
                        {selectedContact.status || "new"}
                      </span>
                    </div> */}
                    <div className="detail-item full-width">
                      <label>Message:</label>
                      <div className="message-content">{selectedContact.message || "No message provided"}</div>
                    </div>
                    <div className="detail-item">
                      <label>Submitted:</label>
                      <span>{formatDate(selectedContact.createdAt)}</span>
                    </div>
                    <div className="detail-item">
                      <label>Reference ID:</label>
                      <span className="reference-id">
                        {selectedContact.referenceId || selectedContact._id || "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="modal-footer-acc">
                  <button
                    className="delete-btn-modal-acc"
                    onClick={() => {
                      console.log("Modal delete button clicked, selectedContact:", selectedContact)
                      console.log("selectedContact._id:", selectedContact?._id)
                      handleDelete(selectedContact?._id)
                    }}
                  >
                    Delete Contact
                  </button>
                  <button className="close-btn-modal-acc" onClick={closeModal}>
                    Close
                  </button>
                </div>
              </>
            ) : (
              <div className="modal-error-acc">
                <p>Failed to load contact details. Please try again.</p>
                <button className="close-btn-modal-acc" onClick={closeModal}>
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default AdminContactContent
