"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import "./Footer.css"

const Footer2 = () => {
  const [currency, setCurrency] = useState("₹INR")

  const currencies = ["₹INR", "$USD", "€EUR", "£GBP", "¥JPY"]

  const handleCurrencyChange = (selectedCurrency) => {
    setCurrency(selectedCurrency)
    console.log("Currency changed to:", selectedCurrency)
  }

  // Initialize Google Translate
  useEffect(() => {
    const addGoogleTranslateScript = () => {
      if (!window.google || !window.google.translate) {
        const script = document.createElement("script")
        script.type = "text/javascript"
        script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        script.async = true
        document.head.appendChild(script)
      }
    }

    // Define the callback function for Google Translate
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          // Only Indian languages
          includedLanguages: "en,hi,bn,ta,te,ml,kn,gu,mr,pa,ur,ne,or,as,mai,bho,sa",
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
          multilanguagePage: true,
        },
        "google_translate_element",
      )

      // Hide Google Translate branding and fix styling after initialization
      setTimeout(() => {
        const googleBranding = document.querySelector(".goog-logo-link")
        if (googleBranding) {
          googleBranding.style.display = "none"
        }

        const poweredBy = document.querySelector(".goog-te-gadget > span")
        if (poweredBy) {
          poweredBy.style.display = "none"
        }

        // Style the translate dropdown
        const translateCombo = document.querySelector(".goog-te-combo")
        if (translateCombo) {
          translateCombo.className = "selector goog-te-combo"

          // Prevent page jumping when language is selected
          translateCombo.addEventListener("change", (e) => {
            e.preventDefault()
            e.stopPropagation()
            // Store current scroll position
            const scrollPosition = window.pageYOffset || document.documentElement.scrollTop

            // After a short delay, restore scroll position
            setTimeout(() => {
              window.scrollTo(0, scrollPosition)
            }, 100)
          })
        }

        // Remove the banner frame that causes page jumping
        const banner = document.querySelector(".goog-te-banner-frame")
        if (banner) {
          banner.remove()
        }
      }, 1000)
    }

    addGoogleTranslateScript()

    // Cleanup function
    return () => {
      delete window.googleTranslateElementInit
    }
  }, [])

  return (
    <div>
      <div className="footer-bottom">
        <div className="footer-legal">
          <span className="copyright">2025 Tailorix, Inc</span>
          <div className="legal-links">
            .<Link to="/privacy">Privacy</Link>.<Link to="/terms">Terms</Link>.<Link to="/refund">Refund Policy</Link>
          </div>
        </div>

        <div className="footer-controls">
          <div className="language-selector">
            <div id="google_translate_element"></div>
          </div>

          <div className="currency-selector">
            <select value={currency} onChange={(e) => handleCurrencyChange(e.target.value)} className="selector">
              {currencies.map((curr) => (
                <option key={curr} value={curr}>
                  {curr}
                </option>
              ))}
            </select>
          </div>

          <div className="social-icons">
            <a href="https://www.instagram.com/tailorix.in?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a href="https://www.facebook.com/profile.php?id=61577663120122&mibextid=wwXIfr&rdid=zZq4OsOenqNd2P9G&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1GLWWfZ7r3%2F%3Fmibextid%3DwwXIfr#" target="_blank" rel="noopener noreferrer" className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/company/tailorix" target="_blank" rel="noopener noreferrer" className="social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.206 24 24 23.226 24 22.271V1.729C24 .774 23.206 0 22.225 0zM7.119 20.452H3.558V9h3.561v11.452zM5.339 7.433a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zM20.452 20.452h-3.558v-5.569c0-1.328-.026-3.037-1.849-3.037-1.85 0-2.134 1.445-2.134 2.94v5.666h-3.558V9h3.416v1.561h.049c.477-.9 1.637-1.849 3.37-1.849 3.604 0 4.271 2.372 4.271 5.455v6.285z" />
                </svg>
              </a>
            {/* <a target="_blank" rel="noopener noreferrer" className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a> */}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer2
