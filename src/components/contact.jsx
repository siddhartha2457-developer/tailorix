"use client"

import "./contact.css"
import { useState } from "react"
import { Mail, Phone, MapPin, Globe, Send, User, MessageSquare, CheckCircle, AlertCircle } from "lucide-react"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    // Clear error message when user starts typing
    if (errorMessage) {
      setErrorMessage("")
    }
    // Clear success message when user starts typing
    if (submitStatus === "success") {
      setSubmitStatus("")
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage("")
    setSubmitStatus("")

    try {
      // Frontend contact form submission
      const response = await fetch("https://dashboard.tailorix.in/api/contact/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
        }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSubmitStatus("success")
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        })
      } else {
        // Handle validation errors or server errors
        if (data.errors && Array.isArray(data.errors)) {
          setErrorMessage(data.errors.join(", "))
        } else {
          setErrorMessage(data.message || "Failed to send message. Please try again.")
        }
        setSubmitStatus("error")
      }
    } catch (error) {
      console.error("Contact form error:", error)
      setErrorMessage("Network error. Please check your connection and try again.")
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="contact-container">
      {/* Hero Section */}
      <div className="hero-section-cc">
        <div className="hero-content">
          <h1 className="hero-title">Contact Us</h1>
          <p className="hero-subtitle">
            Get in touch with us for any queries, support, or business inquiries. We're here to help you with all your
            tailoring needs!
          </p>
        </div>
      </div>

      <div className="main-content">
        <div className="contact-layout">
          {/* Contact Form */}
          <div className="contact-form-section">
            <div className="form-header">
              <MessageSquare className="form-icon" />
              <h2 className="section-title">Send us a Message</h2>
              {/* <p className="section-description">
                Fill out the form below and we'll get back to you within 24-48 hours
              </p> */}
            </div>

            {submitStatus === "success" && (
              <div className="success-message">
                <CheckCircle className="success-icon-cc" />
                <span>Thank you for your message! We'll get back to you soon.</span>
              </div>
            )}

            {submitStatus === "error" && errorMessage && (
              <div className="error-message">
                <AlertCircle className="error-icon-cc" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    <User className="label-icon" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input-cc"
                    placeholder="Enter your full name"
                    disabled={isSubmitting}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    <Mail className="label-icon" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input-cc"
                    placeholder="Enter your email address"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone" className="form-label">
                    <Phone className="label-icon" />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="form-input-cc"
                    placeholder="Enter your 10-digit phone number"
                    pattern="[0-9]{10}"
                    title="Please enter a valid 10-digit phone number"
                    disabled={isSubmitting}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="subject" className="form-label">
                    <MessageSquare className="label-icon" />
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="form-input-cc"
                    disabled={isSubmitting}
                  >
                    <option value="">Select a subject</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Order Related">Order Related</option>
                    <option value="Subscription Support">Subscription Support</option>
                    <option value="Technical Issue">Technical Issue</option>
                    <option value="Refund/Cancellation">Refund/Cancellation</option>
                    <option value="Business Partnership">Business Partnership</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  <MessageSquare className="label-icon" />
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="form-textarea"
                  placeholder="Please describe your query or concern in detail..."
                  disabled={isSubmitting}
                  maxLength="1000"
                ></textarea>
                <div className="character-count">{formData.message.length}/1000 characters</div>
              </div>

              <button type="submit" disabled={isSubmitting} className="submit-button">
                <Send className="button-icon" />
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="contact-info-section">
            <div className="info-header">
              <Phone className="info-header-icon" />
              <h2 className="section-title">Get in Touch</h2>
              <p className="section-description">Reach out to us through any of the following channels</p>
            </div>

            <div className="contact-info2">
              <div className="info-card">
                <div className="info-icon-wrapper">
                  <Mail className="info-icon" />
                </div>
                <div className="info-content">
                  <h3 className="info-title">Email</h3>
                  <p className="info-text">
                    <a href="mailto:support@tailorix.in" className="contact-link">
                      support@tailorix.in
                    </a>
                  </p>
                  <p className="info-description">For general inquiries and support</p>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon-wrapper">
                  <Phone className="info-icon" />
                </div>
                <div className="info-content">
                  <h3 className="info-title">Phone</h3>
                  <p className="info-text">
                    <a href="tel:+919779984499" className="contact-link">
                      +91-9779984499
                    </a>
                  </p>
                  <p className="info-description">Monday to Saturday, 9:00 AM - 6:00 PM IST</p>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon-wrapper">
                  <MapPin className="info-icon" />
                </div>
                <div className="info-content">
                  <h3 className="info-title">Address</h3>
                  <p className="info-text">
                    SCO 66, Parkview Complex High Street,<br></br> Peermuchalla Zirakpur, SAS Nagar<br></br> Mohali
                    Punjab 140603
                  </p>
                </div>
              </div>

              {/* <div className="info-card">
                <div className="info-icon-wrapper">
                  <Building2 className="info-icon" />
                </div>
                <div className="info-content">
                  <h3 className="info-title">Business Details</h3>
                  <p className="info-text">
                    <strong>Company:</strong> Tailorix Private Limited
                    <br />
                    <strong>GST No:</strong> 27XXXXX1234X1ZX
                    <br />
                    <strong>CIN:</strong> U74999MH2023PTC123456
                  </p>
                </div>
              </div> */}

              {/* <div className="info-card">
                <div className="info-icon-wrapper">
                  <Clock className="info-icon" />
                </div>
                <div className="info-content">
                  <h3 className="info-title">Business Hours</h3>
                  <p className="info-text">
                    <strong>Mon - Fri:</strong> 9:00 AM - 7:00 PM
                    <br />
                    <strong>Saturday:</strong> 9:00 AM - 6:00 PM
                    <br />
                    <strong>Sunday:</strong> Closed
                  </p>
                </div>
              </div> */}

              <div className="info-card">
                <div className="info-icon-wrapper">
                  <Globe className="info-icon" />
                </div>
                <div className="info-content">
                  <h3 className="info-title">Follow Us</h3>
                  <div className="social-links">
                    <a href="#" className="social-link">
                      Facebook
                    </a>
                    <a
                      href="https://www.instagram.com/tailorix.in?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                      className="social-link"
                    >
                      Instagram
                    </a>
                    <a href="#" className="social-link">
                      Twitter
                    </a>
                    <a href="#" className="social-link">
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
