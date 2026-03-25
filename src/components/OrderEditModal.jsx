import { useState } from "react"
import "./OrderEditModal.css"

const OrderEditModal = ({ order, onClose, onUpdate }) => {
  const [orderStatus, setOrderStatus] = useState(order.status)
  const [loading, setLoading] = useState(false)

  const statusOptions = ["Accepted","Preparing", "Completed","Cancelled"]

  const mapStatusToBackend = {
    Preparing: "in_progress",
    Completed: "completed",
    Accepted: "accepted", 
    Cancelled: "cancelled"  
  }

  const handleUpdateStatus = async () => {
    const token = localStorage.getItem("token")
    const statusForBackend = mapStatusToBackend[orderStatus]

    if (!statusForBackend) return alert("Invalid status")

    setLoading(true)
    try {
      const response = await fetch(`https://dashboard.tailorix.in/api/bookings/${order._id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: statusForBackend }),
      })

      const data = await response.json()

      if (data.success) {
        onUpdate({ ...order, status: orderStatus })
        onClose()
      } else {
        alert(data.message || "Failed to update status")
      }
    } catch (err) {
      console.error(err)
      alert("Something went wrong")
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
    <div className="modal-overlay-vd" onClick={handleOverlayClick}>
      <div className="modal-container-vd">
        <div className="modal-content-vd">
          {/* Modal Header */}
          <div className="modal-header-vd">
            <h2 className="modal-title-vd">Order No: {order.id}</h2>
          </div>

          {/* Order Details */}
          <div className="order-details-vd">
            <div className="detail-row-vd">
              <span className="detail-label-vd">Customer Name</span>
              <span className="detail-value-vd">{order.customerName}</span>
            </div>

            <div className="detail-row-vd">
              <span className="detail-label-vd">Contact</span>
              <span className="detail-value-vd">{order.contact}</span>
            </div>

            <div className="detail-row-vd">
              <span className="detail-label-vd">Received Date</span>
              <span className="detail-value-vd">{order.receivedDate}</span>
            </div>

            <div className="detail-row-vd">
              <span className="detail-label-vd">Delivery Date</span>
              <span className="detail-value-vd">{order.deliveryDate}</span>
            </div>

            <div className="detail-row-vd">
              <span className="detail-label-vd">Order Amount</span>
              <span className="detail-value-vd">{order.amount}</span>
            </div>

            <div className="detail-row-vd">
              <span className="detail-label-vd">Order Status</span>
              <div className="status-select-container-vd">
                <select
                  value={orderStatus}
                  onChange={(e) => setOrderStatus(e.target.value)}
                  className="status-select-vd"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <div className="select-arrow-vd">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6,9 12,15 18,9" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Update Button */}
          <div className="modal-footer-vd">
            <button className="update-button-vd" onClick={handleUpdateStatus} disabled={loading}>
              {loading ? "Updating..." : "Update status"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderEditModal
