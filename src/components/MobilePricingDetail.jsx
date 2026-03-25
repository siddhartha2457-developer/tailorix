"use client"

import "./MobilePricingDetail.css"

const MobilePricingDetail = ({ plan, onClose, onContinue }) => {
  const handleContinue = () => {
    if (onContinue) {
      onContinue(plan)
    }
    onClose()
  }

  const getButtonText = () => {
    if (plan.id === "basic") return "Continue"
    return `Continue ₹${plan.priceValue}`
  }

  return (
    <div className="mobile-pricing-detail-overlay">
      <div className="mobile-pricing-detail-container">
        {/* Header */}
        <div className="mobile-detail-header">
          <button className="mobile-detail-back-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6"></polyline>
            </svg>
          </button>
          <h1 className="mobile-detail-title">Subscriptions</h1>
          <div className="mobile-detail-spacer"></div>
        </div>

        {/* Content */}
        <div className="mobile-detail-content">
          <div className={`mobile-detail-card ${plan.id}`}>
            <div className="mobile-detail-card-header">
              <div className="mobile-detail-name-row">
                <h3 className="mobile-detail-plan-name">
                  {plan.name}
                  {plan.badge && <span className="mobile-detail-plan-badge">{plan.badge}</span>}
                </h3>
                {plan.id !== "basic" && <span className="mobile-detail-plan-price">{plan.price}</span>}
                {plan.id === "basic" && <span className="mobile-detail-plan-price-free">Free</span>}
              </div>
              <p className="mobile-detail-plan-subtitle">{plan.subtitle}</p>
            </div>

            <div className="mobile-detail-features">
              {plan.features.map((feature, index) => (
                <div key={index} className="mobile-detail-feature-row">
                  <span className="mobile-detail-feature-label">{feature.label}</span>
                  <span className="mobile-detail-feature-value">{feature.value}</span>
                </div>
              ))}
            </div>

            <button
              className={`mobile-detail-continue-btn ${plan.id === "advance" ? "advance" : "default"}`}
              onClick={handleContinue}
            >
              {getButtonText()}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MobilePricingDetail
