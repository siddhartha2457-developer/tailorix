"use client"

import { useEffect, useState } from "react"
import "./PriceSection.css"
import { CheckCircle } from "lucide-react" // Import CheckCircle icon
import { useNavigate } from "react-router-dom"


const PriceSection = () => {
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [paymentLoading, setPaymentLoading] = useState(false)
  const [expandedPlanId, setExpandedPlanId] = useState(null)
const isMobile = window.innerWidth <= 768
  const [activeSubscription, setActiveSubscription] = useState(null) // New state for active subscription
  const navigate = useNavigate()


  // Static plan data with dynamic pricing capability
  const staticPlans = [
    {
      id: "basic",
      name: "Basic",
      displayName: "Basic",
      price: 0,
      originalPrice: 0,
      description: "Starting Plan",
      features: {
        listingLimit: 2,
        visibility: "Limited (City only)",
        customerBooking: false,
        ratings: false,
        whatsapp: false,
        priority: false,
        support: "Community Only",
        coupons: false,
        portfolio: false, // Added for consistency
      },
      color: "#333", // Changed to match screenshot's basic button color
      isPopular: false,
    },
    {
      id: "advance",
      name: "Silver", // Backend name
      displayName: "Advance", // Display name
      price: 499,
      originalPrice: 499,
      description: "Best For housewives and small entrepreneurs",
      features: {
        listingLimit: 10,
        visibility: "Locally, in top 10",
        customerBooking: true,
        ratings: true,
        whatsapp: false,
        priority: true,
        support: "Community Only",
        coupons: false,
        portfolio: false, // Added for consistency
      },
      color: "#E21960", // Changed to match screenshot's advance button color
      isPopular: true,
    },
    {
      id: "premium",
      name: "Gold", // Backend name
      displayName: "Premium", // Display name
      price: 999,
      originalPrice: 999,
      description: "Best For Boutiques and large scale businesses",
      features: {
        listingLimit: 20,
        visibility: "Locally, in top 10",
        customerBooking: true,
        ratings: true,
        whatsapp: true,
        priority: true,
        support: "Email + Chat Support",
        coupons: true,
        portfolio: true,
      },
      color: "#333", // Changed to match screenshot's premium button color
      isPopular: false,
    },
  ]

  const [plans, setPlans] = useState(staticPlans)

  // Function to fetch updated prices from backend (only when needed)
  const featureMap = (backendFeatures) => ({
    listingLimit: backendFeatures.listingLimit,
    visibility:
      backendFeatures.visibility === "city"
        ? "Limited (City only)"
        : backendFeatures.visibility === "state"
        ? "Locally, in top 10"
        : backendFeatures.visibility === "national"
        ? "National"
        : "Unknown",
    customerBooking: backendFeatures.bulkOrders || false,
    ratings: backendFeatures.analytics || false,
    whatsapp: backendFeatures.customBranding || false,
    priority: backendFeatures.prioritySupport || false,
    support: backendFeatures.prioritySupport ? "Email + Chat Support" : "Community Only",
    coupons: backendFeatures.advancedReports || false,
    portfolio: backendFeatures.customBranding || false,
  })

  const fetchUpdatedPrices = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "https://dashboard.tailorix.in"}/api/public/subscription-plans`,
      )
      const data = await response.json()

      if (data.success && data.data.plans) {
        const updatedPlans = plans.map((staticPlan) => {
          const backendPlan = data.data.plans.find((bp) => bp.name === staticPlan.name)
          if (backendPlan) {
            return {
              ...staticPlan,
              price: backendPlan.price,
              backendId: backendPlan._id,
              features: featureMap(backendPlan.features),
            }
          }
          return staticPlan
        })
        setPlans(updatedPlans)
        console.log("Prices updated from backend")
      }
    } catch (error) {
      console.error("Failed to fetch updated prices:", error)
      // Continue with static prices if backend fails
    }
  }

  // Function to fetch current tailor's subscription
  const fetchCurrentSubscription = async () => {
    const token = localStorage.getItem("token")
    if (!token) {
      setActiveSubscription(null)
      return
    }
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "https://dashboard.tailorix.in"}/api/tailor/subscription`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      const data = await response.json()
      if (data.success && data.data.isActive) {
        setActiveSubscription(data.data.subscription)
      } else {
        setActiveSubscription(null)
      }
    } catch (error) {
      console.error("Failed to fetch current subscription:", error)
      setActiveSubscription(null)
    }
  }

  const handlePlanSelect = async (plan) => {
    const token = localStorage.getItem("token")

    if (!token) {
      alert("Please login as a tailor to purchase subscription plans")
      return
    }

    // If the selected plan is already the active subscription, just return
    if (activeSubscription && activeSubscription.planName === plan.name) {
      console.log("This plan is already active.")
       navigate("/vd")
      return // Or navigate to a dashboard/profile page
    }

    setSelectedPlan(plan)
    setPaymentLoading(true)

    try {
      // If prices haven't been fetched from backend, fetch them now
      if (!plan.backendId) {
        await fetchUpdatedPrices()
        // Find the updated plan
        const updatedPlan = plans.find((p) => p.id === plan.id)
        if (updatedPlan && updatedPlan.backendId) {
          plan = updatedPlan
        }
      }

      // If it's a free plan, activate directly
      if (plan.price === 0) {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL || "https://dashboard.tailorix.in"}/api/payment/subscription/activate-free`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              planId: plan.backendId || (await getBackendPlanId(plan.name)),
            }),
          },
        )

        const data = await response.json()

        if (data.success) {
          alert(`${plan.displayName} plan activated successfully!`)
          fetchCurrentSubscription() // Refresh subscription status
        } else {
          alert(`Failed to activate plan: ${data.message}`)
        }
      } else {
        // For paid plans, create payment order
        const planId = plan.backendId || (await getBackendPlanId(plan.name))

        const response = await fetch(
          `${import.meta.env.VITE_API_URL || "https://dashboard.tailorix.in"}/api/payment/subscription/create-order`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ planId }),
          },
        )

        const data = await response.json()

        if (data.success) {
          // Initialize Razorpay payment
          initializeRazorpayPayment(data.data, plan)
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

  const getBackendPlanId = async (planName) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "https://dashboard.tailorix.in"}/api/public/subscription-plans`,
      )
      const data = await response.json()

      if (data.success) {
        const plan = data.data.plans.find((p) => p.name === planName)
        return plan ? plan._id : null
      }
    } catch (error) {
      console.error("Error fetching backend plan ID:", error)
    }
    return null
  }

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true)
        return
      }
      const script = document.createElement("script")
      script.src = "https://checkout.razorpay.com/v1/checkout.js"
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.body.appendChild(script)
    })
  }

  const initializeRazorpayPayment = async (paymentData, plan) => {
    const loaded = await loadRazorpayScript()
    if (!loaded) {
      alert("Failed to load Razorpay SDK. Please check your internet connection.")
      setPaymentLoading(false)
      setSelectedPlan(null)
      return
    }

    const options = {
      key: paymentData.key,
      amount: paymentData.amount * 100,
      currency: paymentData.currency,
      name: "Tailorix",
      description: `Subscription: ${plan.displayName}`,
      order_id: paymentData.gatewayOrderId,
      handler: async (response) => {
        await verifyPayment({
          orderId: paymentData.orderId,
          paymentId: response.razorpay_payment_id,
          signature: response.razorpay_signature,
        })
      },
      prefill: {
        name: "",
        email: "",
        contact: "",
      },
      theme: {
        color: plan.color,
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
        `${import.meta.env.VITE_API_URL || "https://dashboard.tailorix.in"}/api/payment/subscription/verify`,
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
        fetchCurrentSubscription() // Refresh subscription status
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

  useEffect(() => {
    fetchUpdatedPrices()
    fetchCurrentSubscription()
    // eslint-disable-next-line
  }, [])

  return (
    <div className="price-section">
      <div className="price-header">
        <h1 className="main-title">Choose your Subscription plan</h1>
        <p className="subtitle">Unlock endless possibilities</p>
      </div>

      <div className="pricing-cards">
        {plans.map((plan) => {
          const isCurrentPlan = activeSubscription && activeSubscription.planName === plan.name
          const isExpanded = expandedPlanId === plan.id

          // Calculate discount if originalPrice > price
          const hasDiscount = plan.originalPrice > plan.price
          const discountPercent = hasDiscount
            ? Math.round(((plan.originalPrice - plan.price) / plan.originalPrice) * 100)
            : 0

          return (
            <div
              key={plan.id}
              className={`pricing-card ${plan.id === "basic" ? "basic-card" : ""} ${plan.isPopular ? "popular-card" : ""} ${isCurrentPlan ? "active-plan-card" : ""}`}
            >
              {plan.isPopular && <div className="most-popular-badge">Most popular</div>}

              <div className="card-header4">
                <h3 className="plan-name">
                  {plan.displayName} {isCurrentPlan && <CheckCircle size={20} className="checkmark-icon" />}
                </h3>
                <div className="price-wrapper">
                  <div className="price-values">
                    {hasDiscount && (
                      <div className="discount-badge">- {discountPercent}%</div>
                    )}
                    <div className="current-price">
                      {plan.price === 0 ? "Free" : `₹${plan.price.toLocaleString("en-IN")}`}
                    </div>
                    {hasDiscount && (
                      <div className="original-price">
                        ₹{plan.originalPrice.toLocaleString("en-IN")}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <p className="plan-description">{plan.description}</p>

              {/* Know more button only on mobile */}
              {isMobile && (
                <button
                  className="know-more-btn"
                  onClick={() => setExpandedPlanId(isExpanded ? null : plan.id)}
                >
                  {isExpanded ? "Hide details" : "Know more"}
                </button>
              )}

              {/* Features and details: always on desktop, only if expanded on mobile */}
              {(isExpanded || !isMobile) && (
                <div className="features-list">
                  <div className="feature-row">
                    <span className="feature-label">Price</span>
                    <span className="feature-value">₹{plan.price}</span>
                  </div>
                  <div className="feature-row">
                    <span className="feature-label">Profile Visibility</span>
                    <span className="feature-value">{plan.features.visibility}</span>
                  </div>
                  <div className="feature-row">
                    <span className="feature-label">No. of Listings</span>
                    <span className="feature-value">{plan.features.listingLimit} Products/Services</span>
                  </div>
                  <div className="feature-row">
                    <span className="feature-label">Customer Booking Access</span>
                    <span className="feature-value">{plan.features.customerBooking ? "✅" : "❌"}</span>
                  </div>
                  <div className="feature-row">
                    <span className="feature-label">Tailor Rating & Reviews</span>
                    <span className="feature-value">{plan.features.ratings ? "✅" : "❌"}</span>
                  </div>
                  {plan.features.portfolio && (
                    <div className="feature-row">
                      <span className="feature-label">Custom Portfolio Page</span>
                      <span className="feature-value">✅</span>
                    </div>
                  )}
                  <div className="feature-row">
                    <span className="feature-label">WhatsApp Integration</span>
                    <span className="feature-value">{plan.features.whatsapp ? "✅" : "❌"}</span>
                  </div>
                  <div className="feature-row">
                    <span className="feature-label">Priority in Search</span>
                    <span className="feature-value">{plan.features.priority ? "✅" : "❌"}</span>
                  </div>
                  <div className="feature-row">
                    <span className="feature-label">Support Access</span>
                    <span className="feature-value">{plan.features.support}</span>
                  </div>
                  <div className="feature-row">
                    <span className="feature-label">Offer Coupons & Discounts</span>
                    <span className="feature-value">{plan.features.coupons ? "✅" : "❌"}</span>
                  </div>
                </div>
              )}

              <button
                className={`submit-btn ${plan.id === "basic" ? "basic-btn" : ""}`}
                onClick={() => handlePlanSelect(plan)}
                disabled={
                  paymentLoading && selectedPlan?.id === plan.id
                  // Disable paid plans only if user is already on a paid plan
                  || (
                    activeSubscription &&
                    activeSubscription.planName !== "Basic" &&
                    !isCurrentPlan
                  )
                  // Disable "Activate Free" if already on paid plan
                  || (
                    plan.id === "basic" &&
                    activeSubscription &&
                    activeSubscription.planName !== "Basic"
                  )
                }
                style={{ backgroundColor: isCurrentPlan ? "#E21960" : plan.color }}
              >
                {paymentLoading && selectedPlan?.id === plan.id ? (
                  <>
                    <div className="btn-spinner"></div>
                    Processing...
                  </>
                ) : isCurrentPlan ? (
                  "Continue"
                ) : plan.price === 0 ? (
                  activeSubscription && activeSubscription.planName !== "Basic"
                    ? "Already on paid plan"
                    : "Continue Free"
                ) : (
                  `Continue ₹${plan.price}`
                )}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default PriceSection
