"use client"

import { useState } from "react"
import "./MobilePricing.css"
import MobilePricingDetail from "./MobilePricingDetail"

const MobilePricing = ({ plans, onPlanSelect }) => {
  const [selectedPlan, setSelectedPlan] = useState(null)

  const handleKnowMore = (plan) => {
    setSelectedPlan(plan)
  }

  const handleClosePlanDetail = () => {
    setSelectedPlan(null)
  }

  const handleContinue = (plan) => {
    console.log("Continue with plan:", plan.name)
    if (onPlanSelect) {
      onPlanSelect(plan)
    }
    // Add continue logic here
  }

  const getButtonText = (plan) => {
    if (plan.id === "basic") return "Continue Free"
    return `Continue ₹${plan.priceValue}`
  }

  const getButtonClass = (plan) => {
    if (plan.id === "advance") return "advance"
    return "default"
  }

  return (
    <>
      <div className="mobile-pricing-section mobile-only">
        <div className="mobile-pricing-container">
          <div className="mobile-pricing-header">
            <h1 className="mobile-pricing-title">Subscriptions</h1>
          </div>

          <div className="mobile-pricing-cards">
            {plans.map((plan) => (
              <div key={plan.id} className={`mobile-pricing-card ${plan.id}`}>
                {plan.id === "advance" && <div className="popular-badge">Popular</div>}

                <div className="mobile-card-header">
                  <div className="mobile-plan-name-row">
                    <h3 className="mobile-plan-name">
                      {plan.name}
                      {plan.badge && <span className="mobile-plan-badge">{plan.badge}</span>}
                    </h3>
                    {plan.id !== "basic" && <span className="mobile-plan-price">{plan.price}</span>}
                    {plan.id === "basic" && <span className="mobile-plan-price-free">Free</span>}
                  </div>
                  <p className="mobile-plan-subtitle">{plan.subtitle}</p>
                </div>

                <button className="mobile-know-more-btn" onClick={() => handleKnowMore(plan)}>
                  Know more
                </button>

                <button className={`mobile-continue-btn ${getButtonClass(plan)}`} onClick={() => handleContinue(plan)}>
                  {getButtonText(plan)}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Pricing Detail */}
      {selectedPlan && (
        <MobilePricingDetail plan={selectedPlan} onClose={handleClosePlanDetail} onContinue={handleContinue} />
      )}
    </>
  )
}

export default MobilePricing
