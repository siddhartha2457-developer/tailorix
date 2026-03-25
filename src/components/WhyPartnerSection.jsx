import "./WhyPartnerSection.css"
import People from "../assets/icons/ic1.png"
import Chart from "../assets/icons/ic2.png"
import Mail from "../assets/icons/ic3.png"

const WhyPartnerSection = () => {
  return (
    <div className="why-partner-section">
      <div className="why-partner-container">
        <h2 className="why-partner-title">Why should you partner with Tailorix</h2>

        <div className="benefits-grid">
          {/* Attract new Customers */}
          <div className="benefit-item">
            <div className="icon-placeholder"><img src={People}></img></div>
            <h3 className="benefit-title">Attract new Customers</h3>
            <p className="benefit-description">Reach the maximum no of customers by our verified vendors</p>
          </div>

          {/* Your online Presence */}
          <div className="benefit-item">
            <div className="icon-placeholder"><img src={Chart}></img></div>
            <h3 className="benefit-title">Your online Presence</h3>
            <p className="benefit-description">Easily get more your orders
from Local customers</p>
          </div>

          {/* Onboarding Support */}
          <div className="benefit-item">
            <div className="icon-placeholder"><img src={Mail}></img></div>
            <h3 className="benefit-title">Onboarding Support</h3>
            <p className="benefit-description">For any support Email us at Support@tailorix.in</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WhyPartnerSection
