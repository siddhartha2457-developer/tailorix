"use client"

import { useState, useEffect } from "react"
import "./SubscriptionPlans.css"

const SubscriptionPlans = () => {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [paymentLoading, setPaymentLoading] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetchPlans()
    fetchUserInfo()
  }, [])

  const fetchPlans = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "https://dashboard.tailorix.in/"}/api/tailor/subscription/plans`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      const data = await response.json()

      if (data.success) {
        setPlans(data.data.plans)
      } else {
        console.error("Failed to fetch plans:", data.message)
      }
    } catch (error) {
      console.error("Error fetching plans:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchUserInfo = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL || "https://dashboard.tailorix.in/"}/api/tailor/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()

      if (data.success) {
        setUser(data.data.tailor)
      }
    } catch (error) {
      console.error("Error fetching user info:", error)
    }
  }

  const handlePlanSelect = async (plan) => {
    setSelectedPlan(plan)
    setPaymentLoading(true)

    try {
      const token = localStorage.getItem("token")

      // If it's a free plan, activate directly
      if (plan.price === 0) {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL || "https://dashboard.tailorix.in/"}/api/payment/subscription/activate-free`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ planId: plan._id }),
          },
        )

        const data = await response.json()

        if (data.success) {
          alert(`${plan.displayName} activated successfully!`)
          fetchUserInfo() // Refresh user info
        } else {
          alert(`Failed to activate plan: ${data.message}`)
        }
      } else {
        // For paid plans, create payment order
        const response = await fetch(
          `${import.meta.env.VITE_API_URL || "https://dashboard.tailorix.in/"}/api/payment/subscription/create-order`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ planId: plan._id }),
          },
        )

        const data = await response.json()

        if (data.success) {
          // Initialize Razorpay payment
          initializeRazorpayPayment(data.data)
        } else {
          alert(`Failed to create payment order: ${data.message}`)
        }
      }
    } catch (error) {
      console.error("Error selecting plan:", error)
      alert("An error occurred. Please try again.")
    } finally {
      setPaymentLoading(false)
    }
  }

  const initializeRazorpayPayment = (paymentData) => {
    const options = {
      key: paymentData.key,
      amount: paymentData.amount * 100, // Convert to paise
      currency: paymentData.currency,
      name: "Tailorix",
      description: `Subscription: ${paymentData.plan.displayName}`,
      order_id: paymentData.gatewayOrderId,
      handler: async (response) => {
        await verifyPayment({
          orderId: paymentData.orderId,
          paymentId: response.razorpay_payment_id,
          signature: response.razorpay_signature,
        })
      },
      prefill: {
        name: user ? `${user.firstName} ${user.lastName}` : "",
        email: user ? user.email : "",
        contact: user ? user.phone : "",
      },
      theme: {
        color: "#667eea",
      },
      modal: {
        ondismiss: () => {
          setPaymentLoading(false)
          setSelectedPlan(null)
        },
      },
    }

    const razorpay = new window.Razorpay(options)
    razorpay.open()
  }

  const verifyPayment = async (paymentDetails) => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "https://dashboard.tailorix.in/"}/api/payment/subscription/verify`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(paymentDetails),
        },
      )

      const data = await response.json()

      if (data.success) {
        alert("Subscription activated successfully!")
        fetchUserInfo() // Refresh user info
      } else {
        alert(`Payment verification failed: ${data.message}`)
      }
    } catch (error) {
      console.error("Error verifying payment:", error)
      alert("Payment verification failed. Please contact support.")
    } finally {
      setPaymentLoading(false)
      setSelectedPlan(null)
    }
  }

  if (loading) {
    return (
      <div className="subscription-loading">
        <div className="spinner"></div>
        <p>Loading subscription plans...</p>
      </div>
    )
  }

  return (
    <div className="subscription-plans-container">
      <div className="subscription-header">
        <h1>Choose Your Subscription Plan</h1>
        <p>Select the perfect plan for your tailoring business</p>

        {user && (
          <div className="current-subscription">
            <h3>Current Plan: {user.subscription?.planName || "None"}</h3>
            <p>Status: {user.subscription?.isActive ? "Active" : "Inactive"}</p>
            {user.subscription?.endDate && <p>Expires: {new Date(user.subscription.endDate).toLocaleDateString()}</p>}
          </div>
        )}
      </div>

      <div className="plans-grid">
        {plans.map((plan) => (
          <div
            key={plan._id}
            className={`plan-card ${plan.popularPlan ? "popular" : ""} ${selectedPlan?._id === plan._id ? "selected" : ""}`}
            style={{ borderColor: plan.color }}
          >
            {plan.popularPlan && <div className="popular-badge">Most Popular</div>}

            <div className="plan-header">
              <h3 className="plan-name">{plan.displayName}</h3>
              <div className="plan-price">
                <span className="currency">₹</span>
                <span className="amount">{plan.price}</span>
                {plan.price > 0 && <span className="period">/month</span>}
                {plan.price === 0 && <span className="free-badge">FREE</span>}
              </div>
            </div>

            <div className="plan-description">
              <p>{plan.description}</p>
            </div>

            <div className="plan-features">
              <ul>
                <li>
                  <span className="feature-icon">📋</span>
                  {plan.features.listingLimit} Service Listings
                </li>
                <li>
                  <span className="feature-icon">🌍</span>
                  {plan.features.visibility.charAt(0).toUpperCase() + plan.features.visibility.slice(1)} Visibility
                </li>
                <li>
                  <span className="feature-icon">📊</span>
                  Analytics {plan.features.analytics ? "✅" : "❌"}
                </li>
                <li>
                  <span className="feature-icon">🎯</span>
                  Priority Support {plan.features.prioritySupport ? "✅" : "❌"}
                </li>
                <li>
                  <span className="feature-icon">🎨</span>
                  Custom Branding {plan.features.customBranding ? "✅" : "❌"}
                </li>
                <li>
                  <span className="feature-icon">📦</span>
                  Bulk Orders {plan.features.bulkOrders ? "✅" : "❌"}
                </li>
              </ul>
            </div>

            <div className="plan-action">
              <button
                className={`select-plan-btn ${plan.price === 0 ? "free" : "paid"}`}
                onClick={() => handlePlanSelect(plan)}
                disabled={paymentLoading && selectedPlan?._id === plan._id}
                style={{ backgroundColor: plan.color }}
              >
                {paymentLoading && selectedPlan?._id === plan._id ? (
                  <>
                    <div className="btn-spinner"></div>
                    Processing...
                  </>
                ) : (
                  <>{plan.price === 0 ? "Activate Free Plan" : `Subscribe for ₹${plan.price}`}</>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="subscription-info">
        <h3>Why Choose Tailorix Subscription?</h3>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-icon">💰</span>
            <h4>No Order Commissions</h4>
            <p>Customers pay you directly in cash. We don't take any commission from your orders.</p>
          </div>
          <div className="info-item">
            <span className="info-icon">📈</span>
            <h4>Grow Your Business</h4>
            <p>Get more visibility and reach more customers with our subscription plans.</p>
          </div>
          <div className="info-item">
            <span className="info-icon">🛡️</span>
            <h4>Secure & Reliable</h4>
            <p>Your subscription is secure and you can cancel anytime.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionPlans
