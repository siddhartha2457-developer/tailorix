"use client"
import "./Pricing.css"
import MobilePricing from "./MobilePricing"

const pricingPlans = [
  {
    id: "basic",
    name: "Basic",
    price: "Free",
    priceValue: 0,
    subtitle: "Best For checkout",
    badge: "✓",
    features: [
      { label: "Price", value: "₹0" },
      { label: "Profile Visibility", value: "Limited (City only)" },
      { label: "No. of Listings", value: "2 Products/Services" },
      { label: "Customer Booking Access", value: "✓" },
      { label: "Tailor Rating & Reviews", value: "✓" },
      { label: "WhatsApp Integration", value: "✓" },
      { label: "Priority in Search", value: "✓" },
      { label: "Support Access", value: "Community Only" },
      { label: "Offer Coupons & Discounts", value: "✓" },
    ],
    buttonText: "Submit",
    buttonClass: "primary",
    highlighted: true,
  },
  {
    id: "advance",
    name: "Advance",
    price: "₹499",
    priceValue: 499,
    subtitle: "Best For housewives and small entrepreneurs",
    features: [
      { label: "Price", value: "₹499" },
      { label: "Profile Visibility", value: "Locally, in top 10" },
      { label: "No. of Listings", value: "10 Products/Services" },
      { label: "Customer Booking Access", value: "✓" },
      { label: "Tailor Rating & Reviews", value: "✓" },
      { label: "WhatsApp Integration", value: "✓" },
      { label: "Priority in Search", value: "✓" },
      { label: "Support Access", value: "Community Only" },
      { label: "Offer Coupons & Discounts", value: "✓" },
    ],
    buttonText: "Submit",
    buttonClass: "secondary",
  },
  {
    id: "premium",
    name: "Premium",
    price: "₹999",
    priceValue: 999,
    subtitle: "Best For Boutiques and large scale businesses",
    features: [
      { label: "Price", value: "₹999" },
      { label: "Profile Visibility", value: "Locally, in top 10" },
      { label: "No. of Listings", value: "20 Products/Services" },
      { label: "Customer Booking Access", value: "✓" },
      { label: "Tailor Rating & Reviews", value: "✓" },
      { label: "Custom Portfolio Page", value: "✓" },
      { label: "Priority in Search", value: "✓" },
      { label: "Support Access", value: "Email + Chat Support" },
      { label: "Offer Coupons & Discounts", value: "✓" },
    ],
    buttonText: "Submit",
    buttonClass: "secondary",
  },
]

const Pricing = () => {
  const handlePlanSelect = (plan) => {
    console.log("Selected plan:", plan.name, "Price:", plan.priceValue)
    // Add plan selection logic here
  }

  return (
    <>
      {/* Desktop Version */}
      <div className="pricing-section desktop-only">
        <div className="pricing-container">
          <div className="pricing-header">
            <h1 className="pricing-title">Choose your Subscription plan</h1>
            <p className="pricing-subtitle">Unlock endless possibilities</p>
          </div>

          <div className="pricing-cards">
            {pricingPlans.map((plan) => (
              <div key={plan.id} className={`pricing-card ${plan.highlighted ? "highlighted" : ""}`}>
                <div className="card-header">
                  <div className="plan-name-row">
                    <h3 className="plan-name">
                      {plan.name}
                      {plan.badge && <span className="plan-badge">{plan.badge}</span>}
                    </h3>
                    <span className="plan-price">{plan.price}</span>
                  </div>
                  <p className="plan-subtitle">{plan.subtitle}</p>
                </div>

                <div className="card-features">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="feature-row">
                      <span className="feature-label">{feature.label}</span>
                      <span className="feature-value">{feature.value}</span>
                    </div>
                  ))}
                </div>

                <button className={`plan-button ${plan.buttonClass}`} onClick={() => handlePlanSelect(plan)}>
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Version */}
      <MobilePricing plans={pricingPlans} onPlanSelect={handlePlanSelect} />
    </>
  )
}

export default Pricing
