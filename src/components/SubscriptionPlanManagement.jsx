"use client"

import { useState, useEffect } from "react"
// import AdminApiService from "../services/adminApi" // Assuming adminApi.js is in the parent directory
import adminApi from "../services/adminApi"
import "./SubscriptionPlanManagement.css"
import { Plus, Edit, Trash2, Save, X } from "lucide-react" // Lucide icons

const SubscriptionPlanManagement = () => {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editingPlanId, setEditingPlanId] = useState(null)
  const [editedPlan, setEditedPlan] = useState({
    name: "",
    price: "",
    duration: "", // e.g., "monthly", "yearly"
    description: "",
  })
  const [newPlan, setNewPlan] = useState({
    name: "",
    price: "",
    duration: "",
    description: "",
  })
  const [message, setMessage] = useState("")

  // const adminApi = new AdminApiService()

  useEffect(() => {
    fetchPlans()
  }, [])

  const fetchPlans = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await adminApi.getSubscriptionPlans()
      if (response.success && Array.isArray(response.data)) {
        setPlans(response.data)
      } else {
        setError(response.message || "Failed to fetch subscription plans.")
      }
    } catch (err) {
      setError(err.message || "An error occurred while fetching plans.")
    } finally {
      setLoading(false)
    }
  }

  const handleEditClick = (plan) => {
    setEditingPlanId(plan._id)
    setEditedPlan({
      name: plan.planName,
      price: plan.price,
      duration: plan.duration,
      description: plan.description || "",
    })
  }

  const handleCancelEdit = () => {
    setEditingPlanId(null)
    setEditedPlan({ name: "", price: "", duration: "", description: "" })
  }

  const handleSavePlan = async (planId) => {
    setLoading(true)
    setMessage("")
    try {
      const response = await adminApi.updateSubscriptionPlan(planId, {
        planName: editedPlan.name,
        price: Number.parseFloat(editedPlan.price),
        duration: editedPlan.duration,
        description: editedPlan.description,
      })
      if (response.success) {
        setMessage("Plan updated successfully!")
        fetchPlans() // Re-fetch to get the latest data
        handleCancelEdit()
      } else {
        setMessage(response.message || "Failed to update plan.")
      }
    } catch (err) {
      setMessage(err.message || "An error occurred while updating plan.")
    } finally {
      setLoading(false)
    }
  }

  const handleDeletePlan = async (planId) => {
    if (!window.confirm("Are you sure you want to delete this plan?")) {
      return
    }
    setLoading(true)
    setMessage("")
    try {
      const response = await adminApi.deleteSubscriptionPlan(planId)
      if (response.success) {
        setMessage("Plan deleted successfully!")
        fetchPlans() // Re-fetch to get the latest data
      } else {
        setMessage(response.message || "Failed to delete plan.")
      }
    } catch (err) {
      setMessage(err.message || "An error occurred while deleting plan.")
    } finally {
      setLoading(false)
    }
  }

  const handleCreateNewPlan = async () => {
    if (!newPlan.name || !newPlan.price || !newPlan.duration) {
      setMessage("Please fill in all fields for the new plan.")
      return
    }
    setLoading(true)
    setMessage("")
    try {
      const response = await adminApi.createSubscriptionPlan({
        planName: newPlan.name,
        price: Number.parseFloat(newPlan.price),
        duration: newPlan.duration,
        description: newPlan.description,
      })
      if (response.success) {
        setMessage("New plan created successfully!")
        setNewPlan({ name: "", price: "", duration: "", description: "" }) // Clear form
        fetchPlans() // Re-fetch to get the latest data
      } else {
        setMessage(response.message || "Failed to create new plan.")
      }
    } catch (err) {
      setMessage(err.message || "An error occurred while creating new plan.")
    } finally {
      setLoading(false)
    }
  }

  if (loading && plans.length === 0) {
    return (
      <div className="subscription-management-spm">
        <div className="loading-spinner-spm">Loading plans...</div>
      </div>
    )
  }

  return (
    <div className="subscription-management-spm">
      <h2 className="spm-title">Subscription Plan Management</h2>

      {message && <div className="spm-message">{message}</div>}
      {error && <div className="spm-error">{error}</div>}

      {/* Add New Plan Section */}
      <div className="spm-section add-new-plan-spm">
        <h3 className="spm-section-title">Add New Plan</h3>
        <div className="spm-form-grid">
          <input
            type="text"
            placeholder="Plan Name (e.g., Gold)"
            value={newPlan.name}
            onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
            className="spm-input"
          />
          <input
            type="number"
            placeholder="Price (e.g., 999)"
            value={newPlan.price}
            onChange={(e) => setNewPlan({ ...newPlan, price: e.target.value })}
            className="spm-input"
          />
          <select
            value={newPlan.duration}
            onChange={(e) => setNewPlan({ ...newPlan, duration: e.target.value })}
            className="spm-select"
          >
            <option value="">Select Duration</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
            <option value="quarterly">Quarterly</option>
          </select>
          <textarea
            placeholder="Description (optional)"
            value={newPlan.description}
            onChange={(e) => setNewPlan({ ...newPlan, description: e.target.value })}
            className="spm-textarea"
            rows="2"
          ></textarea>
          <button onClick={handleCreateNewPlan} className="spm-button spm-button-primary" disabled={loading}>
            <Plus size={18} /> {loading ? "Creating..." : "Create Plan"}
          </button>
        </div>
      </div>

      {/* Existing Plans Section */}
      <div className="spm-section existing-plans-spm">
        <h3 className="spm-section-title">Existing Plans</h3>
        {plans.length === 0 && !loading && <p className="spm-no-data">No subscription plans found.</p>}
        <div className="spm-plans-grid">
          {plans.map((plan) => (
            <div key={plan._id} className="spm-plan-card">
              {editingPlanId === plan._id ? (
                <>
                  <input
                    type="text"
                    value={editedPlan.name}
                    onChange={(e) => setEditedPlan({ ...editedPlan, name: e.target.value })}
                    className="spm-input"
                  />
                  <input
                    type="number"
                    value={editedPlan.price}
                    onChange={(e) => setEditedPlan({ ...editedPlan, price: e.target.value })}
                    className="spm-input"
                  />
                  <select
                    value={editedPlan.duration}
                    onChange={(e) => setEditedPlan({ ...editedPlan, duration: e.target.value })}
                    className="spm-select"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                    <option value="quarterly">Quarterly</option>
                  </select>
                  <textarea
                    value={editedPlan.description}
                    onChange={(e) => setEditedPlan({ ...editedPlan, description: e.target.value })}
                    className="spm-textarea"
                    rows="2"
                  ></textarea>
                  <div className="spm-card-actions">
                    <button
                      onClick={() => handleSavePlan(plan._id)}
                      className="spm-button spm-button-save"
                      disabled={loading}
                    >
                      <Save size={16} /> Save
                    </button>
                    <button onClick={handleCancelEdit} className="spm-button spm-button-cancel" disabled={loading}>
                      <X size={16} /> Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h4 className="spm-plan-name">{plan.planName}</h4>
                  <p className="spm-plan-price">
                    ₹{plan.price} / {plan.duration}
                  </p>
                  <p className="spm-plan-description">{plan.description || "No description provided."}</p>
                  <div className="spm-card-actions">
                    <button onClick={() => handleEditClick(plan)} className="spm-button spm-button-edit">
                      <Edit size={16} /> Edit
                    </button>
                    <button
                      onClick={() => handleDeletePlan(plan._id)}
                      className="spm-button spm-button-delete"
                      disabled={loading}
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SubscriptionPlanManagement
