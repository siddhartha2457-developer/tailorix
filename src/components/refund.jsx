import "./terms.css"

const Refund = () => {
  return (
    <div className="terms-container">
      <div className="terms-content">
        <h1 className="terms-title">Refund & Cancellation Policy</h1>
        <h2 className="terms-subtitle">Refund & Cancellation Policy — Tailorix.in</h2>

        <div className="terms-text">
          <p className="welcome-text">
            We aim to deliver the best tailoring experience. Since our services are customized as per your measurements
            and preferences, please review our refund and cancellation terms carefully.
          </p>

          <section className="policy-section">
            <h3 className="section-title">Refund Eligibility for One-Time Orders</h3>
            <p>Refunds are only applicable in the following cases:</p>
            <ul className="terms-list">
              <li>
                If we are unable to deliver your order due to unforeseen circumstances, a full refund will be issued.
              </li>
              <li>
                If there is a major defect in stitching or fitting, and the issue cannot be rectified after alterations,
                you may request a refund.
              </li>
              <li>
                If the delivered product significantly differs from the agreed specifications and cannot be corrected.
              </li>
              <li>In case of duplicate payments or technical errors during payment processing.</li>
            </ul>
            <p>
              <strong>Note:</strong> Refunds will not be provided for incorrect measurements submitted by the customer
              or for change of mind after the service is started.
            </p>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Refund Request Process</h3>
            <p>To request a refund or alteration:</p>
            <ul className="terms-list">
              <li>Contact us within 48 hours of receiving your order</li>
              <li>Provide your order number and detailed description of the issue</li>
              <li>Submit clear photographs showing the defect or issue (if applicable)</li>
              <li>Our team will review your request within 2-3 business days</li>
              <li>If approved, refund processing will begin immediately</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Subscription Plans - Cancellation & Refunds</h3>
            <p>
              When you subscribe to a plan, your recurring payments are processed securely by our payment partner, **Razorpay**. Please note the following:
            </p>
            <ul className="terms-list">
              <li>
                <strong>Cancellation:</strong> You can cancel your subscription at any time from your account dashboard. Cancellation will take effect at the end of your current billing cycle. This will prevent all future recurring payments.
              </li>
              <li>
                <strong>Refunds:</strong> All payments for subscription plans are **non-refundable**. Since you are granted access to the service immediately upon payment, we do not offer refunds for any partial or unused subscription periods.
              </li>
              <li>
                <strong>Unused Credits:</strong> Any unused credits or services will remain available until your subscription period expires. They cannot be refunded or transferred.
              </li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Refund Processing Timeline</h3>
            <p>Once a refund is approved:</p>
            <ul className="terms-list">
              <li>
                <strong>Credit/Debit Cards:</strong> 5-7 business days
              </li>
              <li>
                <strong>Net Banking:</strong> 5-7 business days
              </li>
              <li>
                <strong>UPI/Wallets:</strong> 3-5 business days
              </li>
              <li>
                <strong>Bank Transfer:</strong> 3-5 business days
              </li>
            </ul>
            <p>
              Refund processing times may vary depending on your bank or payment provider. You will receive an email
              confirmation once the refund is initiated.
            </p>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Order Cancellation</h3>
            <p>You can cancel your order:</p>
            <ul className="terms-list">
              <li>
                <strong>Before Production:</strong> Full refund within 24 hours of order placement
              </li>
              <li>
                <strong>During Production:</strong> Cancellation may incur material and processing charges
              </li>
              <li>
                <strong>After Completion:</strong> Cancellation not permitted unless covered under refund eligibility
              </li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Alteration Policy</h3>
            <p>Before requesting a refund, we offer:</p>
            <ul className="terms-list">
              <li>Free alterations for fitting issues within 7 days of delivery</li>
              <li>Up to 2 rounds of alterations at no additional cost</li>
              <li>Pick-up and delivery service for alterations (charges may apply)</li>
              <li>If alterations cannot resolve the issue, refund will be considered</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Non-Refundable Items</h3>
            <p>The following are not eligible for refunds:</p>
            <ul className="terms-list">
              <li>Orders with incorrect measurements provided by the customer</li>
              <li>Custom designs approved by the customer</li>
              <li>Orders cancelled after production has started (unless defective)</li>
              <li>Damage caused by customer misuse or negligence</li>
              <li>Orders delivered as per agreed specifications</li>
              <li>Subscription fees once a payment has been successfully processed</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Dispute Resolution</h3>
            <p>
              If you're not satisfied with our refund decision, you can escalate the matter by contacting our customer
              service team. We are committed to resolving all disputes fairly and promptly. For payment-related
              disputes, you may also contact your bank or payment provider.
            </p>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Force Majeure</h3>
            <p>
              In cases of natural disasters, government restrictions, or other circumstances beyond our control that
              prevent service delivery, full refunds will be processed automatically within 7-10 business days.
            </p>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Contact Information</h3>
            <p>
              For any concerns, refund requests, or questions about this policy, contact us at{" "}
              <a href="mailto:support@tailorix.in" className="email-link">
                support@tailorix.in
              </a>{" "}
              or call us at{" "}
              <a href="tel:9878540237" className="email-link">
                +91-9878540237
              </a>
              .
            </p>
            <p>Our customer service team is available Monday to Saturday, 9:00 AM to 6:00 PM IST.</p>
          </section>

          <section className="policy-section">
            <h3 className="section-title">Policy Updates</h3>
            <p>
              This refund policy may be updated from time to time. Any changes will be communicated via email to
              registered customers and updated on our website. Continued use of our services after policy updates
              constitutes acceptance of the revised terms.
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

export default Refund