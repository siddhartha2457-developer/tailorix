import "./terms.css"

const Terms = () => {
  return (
    <div className="terms-container">
      <div className="terms-content">
        <h1 className="terms-title">Terms & Conditions</h1>
        <h2 className="terms-subtitle">Terms and Conditions — Tailorix.in</h2>

        <div className="terms-text">
          <p className="welcome-text">
            Welcome to Tailorix.in! By accessing or using our website and services, you agree to abide by these terms
            and conditions. Please read them carefully before using our platform.
          </p>

          <section className="policy-section">
            <h3 className="section-title">1. Acceptance of Terms</h3>
            <p>
              By accessing, browsing, or using Tailorix.in, you acknowledge that you have read, understood, and agree to
              be bound by these Terms and Conditions and our Privacy Policy. If you do not agree to these terms, please
              do not use our services.
            </p>
            <ul className="terms-list">
              <li>These terms constitute a legally binding agreement between you and Tailorix.in</li>
              <li>You must be at least 18 years old to use our services</li>
              <li>By placing an order, you confirm you have legal capacity to enter into contracts</li>
              <li>These terms apply to all users, including browsers, customers, and subscribers</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">2. Service Description</h3>
            <p>Tailorix.in provides custom tailoring services including:</p>
            <ul className="terms-list">
              <li>Custom clothing design and stitching services</li>
              <li>Measurement consultation and fitting services</li>
              <li>Alteration and repair services</li>
              <li>Subscription plans for regular tailoring needs</li>
              <li>Online consultation and design assistance</li>
              <li>Home pickup and delivery services (where available)</li>
            </ul>
            <p>
              All services are subject to availability and may vary based on location, demand, and seasonal factors.
            </p>
          </section>

          <section className="policy-section">
            <h3 className="section-title">3. User Obligations and Account Responsibilities</h3>
            <p>When using our services, you agree to:</p>
            <ul className="terms-list">
              <li>Provide accurate and complete information when placing an order</li>
              <li>Provide correct measurements and specifications for your orders</li>
              <li>Maintain the confidentiality of your account credentials</li>
              <li>Notify us immediately of any unauthorized use of your account</li>
              <li>Use our services only for lawful purposes</li>
              <li>Respect intellectual property rights of designs and patterns</li>
              <li>Provide feedback and reviews honestly and constructively</li>
              <li>Comply with all applicable local, state, and federal laws</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">4. Payment Terms and Conditions</h3>
            <p>Payment terms for our services:</p>
            <ul className="terms-list">
              <li>All payments must be made in advance as per the pricing mentioned on the website</li>
              <li>We accept major credit cards, debit cards, UPI, net banking, and digital wallets through our trusted payment partners, including **Razorpay**.</li>
              <li>Prices are in Indian Rupees (INR) and include applicable taxes</li>
              <li>Payment confirmation is required before order processing begins</li>
              <li>Failed payments may result in order cancellation</li>
              <li>We reserve the right to change prices with prior notice</li>
              <li>Promotional offers are subject to terms and conditions</li>
              <li>Refunds will be processed as per our Refund and Cancellation Policy for subscriptions and orders.</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">5. Subscription Services</h3>
            <p>For subscription-based plans:</p>
            <ul className="terms-list">
              <li>By subscribing, you authorize us to use our payment partner **Razorpay** to automatically charge your chosen payment method on a recurring basis as per your selected plan.</li>
              <li>Subscriptions automatically renew at the end of each billing cycle unless cancelled by you.</li>
              <li>Subscription fees are charged in advance for each billing cycle and are non-refundable.</li>
              <li>You can cancel your subscription at any time from your account dashboard. Upon cancellation, your subscription will remain active until the end of the current billing cycle, and no further charges will be applied.</li>
              <li>Unused services or credits expire at the end of the subscription period and do not roll over.</li>
              <li>Subscription benefits cannot be transferred to other users.</li>
              <li>We may modify subscription terms and pricing with a minimum of 30 days' advance notice to you.</li>
            </ul>
          </section>
          
          <section className="policy-section">
            <h3 className="section-title">6. Refund and Cancellation Policy</h3>
            <p>
              Our refund and cancellation policy for both one-time orders and subscriptions:
            </p>
            <ul className="terms-list">
              <li><strong>For One-Time Orders:</strong> Cancellations must be requested within 24 hours of placing the order for a full refund. After 24 hours, an order cannot be cancelled as fabric procurement and tailoring processes will have begun.</li>
              <li><strong>For Subscription Plans:</strong> All subscription fees are non-refundable. Once a payment has been processed for a billing cycle, it cannot be refunded. You may cancel your subscription at any time to prevent future charges.</li>
              <li><strong>For Alterations:</strong> We do not offer refunds on completed alteration services. We will re-alter the garment free of charge if the issue is due to our error.</li>
              <li><strong>Processing Refunds:</strong> Approved refunds will be processed and credited to your original payment method within 7-10 business days.</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">7. Order Processing and Delivery</h3>
            <p>Our order fulfillment process:</p>
            <ul className="terms-list">
              <li>Delivery timelines are indicative and may vary based on work complexity and order volume</li>
              <li>Rush orders may incur additional charges</li>
              <li>We will notify you of any significant delays in delivery</li>
              <li>Delivery address changes must be requested at least 24 hours before dispatch</li>
              <li>Failed delivery attempts may result in additional charges</li>
              <li>Risk of loss passes to you upon delivery</li>
              <li>Inspection of delivered items should be done within 48 hours</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">8. Quality Assurance and Alterations</h3>
            <p>We are committed to quality:</p>
            <ul className="terms-list">
              <li>All garments undergo quality checks before delivery</li>
              <li>Free alterations provided within 7 days of delivery for fitting issues</li>
              <li>Up to 2 rounds of alterations included in the original price</li>
              <li>Additional alterations may incur charges</li>
              <li>Alteration requests must be made within specified timeframes</li>
              <li>Some design changes may not be possible after production starts</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">9. Intellectual Property Rights</h3>
            <p>Regarding intellectual property:</p>
            <ul className="terms-list">
              <li>All website content, designs, and logos are owned by Tailorix.in</li>
              <li>Custom designs created for you remain your property after full payment</li>
              <li>We retain the right to showcase completed work for promotional purposes</li>
              <li>You may not reproduce, distribute, or sell our proprietary designs</li>
              <li>Any feedback or suggestions you provide may be used by us without compensation</li>
              <li>Third-party trademarks and copyrights are respected</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">10. Limitation of Liability</h3>
            <p>Our liability limitations:</p>
            <ul className="terms-list">
              <li>We are not liable for damages beyond the cost of the specific service</li>
              <li>We are not responsible for indirect, incidental, or consequential damages</li>
              <li>Our total liability is limited to the amount paid for the specific order</li>
              <li>We are not liable for delays due to circumstances beyond our control</li>
              <li>Color variations due to screen displays are not grounds for liability</li>
              <li>We are not responsible for damage due to improper care or use</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">11. Service Availability and Restrictions</h3>
            <p>Service availability terms:</p>
            <ul className="terms-list">
              <li>We reserve the right to refuse service to anyone for any reason at any time</li>
              <li>Services may be temporarily unavailable due to maintenance or technical issues</li>
              <li>We may discontinue certain services with reasonable notice</li>
              <li>Geographic restrictions may apply to certain services</li>
              <li>Seasonal variations in service availability may occur</li>
              <li>We reserve the right to limit quantities or refuse orders</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">12. User Conduct and Prohibited Activities</h3>
            <p>Prohibited activities include:</p>
            <ul className="terms-list">
              <li>Misuse of our platform, including fraudulent activity or inappropriate behavior</li>
              <li>Attempting to gain unauthorized access to our systems</li>
              <li>Uploading malicious content or viruses</li>
              <li>Harassing or abusing our staff or other customers</li>
              <li>Using our services for illegal purposes</li>
              <li>Violating intellectual property rights</li>
              <li>Creating fake accounts or providing false information</li>
            </ul>
            <p>Violation of these terms may result in account suspension or termination.</p>
          </section>

          <section className="policy-section">
            <h3 className="section-title">13. Account Termination</h3>
            <p>Account termination conditions:</p>
            <ul className="terms-list">
              <li>You may close your account at any time</li>
              <li>We may suspend or terminate accounts for terms violations</li>
              <li>Pending orders will be completed unless cancelled by mutual agreement</li>
              <li>Account data may be retained as per our Privacy Policy</li>
              <li>Subscription benefits end immediately upon termination</li>
              <li>Outstanding payments remain due after account closure</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">14. Force Majeure</h3>
            <p>
              We are not liable for delays or failures in performance due to circumstances beyond our reasonable
              control, including but not limited to:
            </p>
            <ul className="terms-list">
              <li>Natural disasters, floods, earthquakes, or severe weather</li>
              <li>Government actions, regulations, or restrictions</li>
              <li>Labor strikes or disputes</li>
              <li>Supply chain disruptions</li>
              <li>Technical failures or cyber attacks</li>
              <li>Pandemic or health emergencies</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">15. Dispute Resolution and Governing Law</h3>
            <p>For dispute resolution:</p>
            <ul className="terms-list">
              <li>These terms are governed by the laws of India</li>
              <li>Disputes will be resolved through binding arbitration when possible</li>
              <li>Courts in [Your City] have exclusive jurisdiction</li>
              <li>We encourage resolution through direct communication first</li>
              <li>Legal proceedings must be initiated within one year of the dispute</li>
              <li>Class action lawsuits are not permitted</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">16. Privacy and Data Protection</h3>
            <p>
              Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and
              protect your personal information. By using our services, you consent to our data practices as described
              in our Privacy Policy.
            </p>
          </section>

          <section className="policy-section">
            <h3 className="section-title">17. Communication and Notifications</h3>
            <p>Regarding communications:</p>
            <ul className="terms-list">
              <li>We may send order updates, promotional emails, and service notifications</li>
              <li>You can opt-out of promotional communications at any time</li>
              <li>Important service notifications cannot be opted out of</li>
              <li>We may contact you via phone, email, or SMS</li>
              <li>Communication preferences can be managed in your account settings</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">18. Modifications to Terms</h3>
            <p>
              These terms may be updated from time to time. Please review them periodically. Significant changes will be
              communicated via email or website notification. Continued use of our services after changes constitutes
              acceptance of the modified terms.
            </p>
          </section>

          <section className="policy-section">
            <h3 className="section-title">19. Contact Information</h3>
            <p>For questions about these terms, our services, or any concerns, please contact us:</p>
            <ul className="terms-list">
              <li>
                Email:{" "}
                <a href="mailto:support@tailorix.in" className="email-link">
                  support@tailorix.in
                </a>
              </li>
              <li>
                Phone:{" "}
                <a href="tel:9878540237" className="email-link">
                  +91-9878540237
                </a>
              </li>
              <li>Business Hours: Monday to Saturday, 9:00 AM to 6:00 PM IST</li>
              <li>Response Time: We aim to respond within 24-48 hours</li>
            </ul>
          </section>

          <section className="policy-section">
            <h3 className="section-title">20. Severability</h3>
            <p>
              If any provision of these terms is found to be unenforceable or invalid, the remaining provisions will
              continue to be valid and enforceable to the fullest extent permitted by law.
            </p>
          </section>

          <section className="policy-section">
            <h3 className="section-title">21. Entire Agreement</h3>
            <p>
              These Terms and Conditions, together with our Privacy Policy and Refund Policy, constitute the entire
              agreement between you and Tailorix.in regarding the use of our services.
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

export default Terms