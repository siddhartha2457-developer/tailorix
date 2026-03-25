import "./terms.css"

const Privacy = () => {
  return (
    <div className="terms-container">
      <div className="terms-content">
        <h1 className="terms-title">Privacy Policy</h1>
        <h2 className="terms-subtitle">Privacy Policy — Tailorix.in</h2>

        <div className="terms-text">
          <p className="welcome-text">
            At Tailorix.in, we respect your privacy and are committed to protecting your personal information.
          </p>

          <section className="policy-section">
            <h3 className="section-title">Information We Collect</h3>
            <p>
              When you use our website and services, we may collect your name, email, phone number, address, and
              measurement details to provide our tailoring services efficiently. We also collect:
            </p>
            <ul className="terms-list">
              <li>Personal identification information (name, email address, phone number)</li>
              <li>Billing and shipping addresses</li>
              <li>Body measurements and fitting preferences</li>
              <li>Order history and communication records</li>
              <li>Payment information (processed securely through third-party providers)</li>
              <li>Website usage data and cookies for improving user experience</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">How We Use Your Information</h3>
            <p>We use your personal information to:</p>
            <ul className="terms-list">
              <li>Process and fulfill your tailoring orders</li>
              <li>Communicate with you about your orders and services</li>
              <li>Provide customer support and respond to inquiries</li>
              <li>Improve our website functionality and user experience</li>
              <li>Send promotional emails (with your consent)</li>
              <li>Comply with legal obligations and prevent fraud</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Data Protection and Security</h3>
            <p>
              We use secure servers and encryption methods to protect your data. Your personal information is stored on
              secure servers with restricted access. We implement industry-standard security measures including:
            </p>
            <ul className="terms-list">
              <li>SSL encryption for data transmission</li>
              <li>Secure payment processing through trusted providers</li>
              <li>Regular security audits and updates</li>
              <li>Limited access to personal data on a need-to-know basis</li>
              <li>Data backup and recovery procedures</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Data Sharing and Third Parties</h3>
            <p>
              We never sell, rent, or share your data with third parties without your consent, except as required by
              law. We may share limited information with:
            </p>
            <ul className="terms-list">
              <li>Trusted service providers who assist in order fulfillment</li>
              <li>Payment processors for secure transaction handling</li>
              <li>Shipping partners for delivery purposes</li>
              <li>Legal authorities when required by law or to protect our rights</li>
            </ul>
          </section>

           {/* New Section for Subscription Policy */}
           <section className="policy-section">
            <h3 className="section-title">Subscription and Recurring Payments Policy</h3>
            <p>
              When you subscribe to a plan on Tailorix.in, your recurring payments are securely handled by our trusted third-party payment gateway, <strong>Razorpay</strong>. By initiating a subscription, you consent to the following:
            </p>
            <ul className="terms-list">
              <li><strong>Payment Authorization:</strong> You authorize Razorpay to store your payment information and to automatically charge your chosen payment method on a recurring basis as per your selected subscription plan.</li>
              <li><strong>Recurring Charges:</strong> Your payment method will be charged automatically on the specified renewal date until you cancel the subscription.</li>
              <li><strong>Cancellation Policy:</strong> You can cancel your subscription at any time through your account settings. Upon cancellation, your subscription will remain active until the end of the current billing cycle, and you will not be charged for subsequent cycles.</li>
              <li><strong>Refunds:</strong> Payments for subscriptions are generally non-refundable. In exceptional cases, refunds will be handled on a case-by-case basis at our discretion.</li>
              <li><strong>Data Security:</strong> While Razorpay handles your payment data, we do not store your full card details on our servers. The payment process is secured with SSL encryption and is compliant with industry standards to protect your financial information.</li>
            </ul>
            <p>
              By subscribing to our services, you acknowledge and agree to this policy.
            </p>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Your Rights and Choices</h3>
            <p>You have the right to:</p>
            <ul className="terms-list">
              <li>Access and review your personal information</li>
              <li>Request corrections to inaccurate data</li>
              <li>Delete your account and associated data</li>
              <li>Opt-out of promotional communications</li>
              <li>Request data portability</li>
              <li>Withdraw consent for data processing</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Cookies and Tracking</h3>
            <p>
              Our website uses cookies to enhance your browsing experience. These small files help us remember your
              preferences and improve site functionality. You can control cookie settings through your browser, though
              some features may not work properly if cookies are disabled.
            </p>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Data Retention</h3>
            <p>
              We retain your personal information only as long as necessary to provide our services and comply with
              legal obligations. Order and measurement data may be kept for up to 7 years for warranty and reorder
              purposes, unless you request earlier deletion.
            </p>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Updates to This Policy</h3>
            <p>
              This Privacy Policy may be updated from time to time to reflect changes in our practices or legal
              requirements. We will notify you of significant changes via email or website notice. Please review this
              policy periodically to stay informed about how we protect your information.
            </p>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Contact Us</h3>
            <p>
              By using Tailorix.in, you agree to this Privacy Policy. If you have any questions about our privacy
              practices, concerns about your data, or wish to exercise your rights, please email us at{" "}
              <a href="mailto:support@tailorix.in" className="email-link">
                support@tailorix.in
              </a>
              .
            </p>
          </section>

          <p className="last-updated">
            <em>Last updated: {new Date().toLocaleDateString()}</em>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Privacy
