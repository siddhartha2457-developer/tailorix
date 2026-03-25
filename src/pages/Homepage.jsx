import { useState, useEffect } from "react"
import Navbar from '../components/Navbar'
import Herosection from '../components/Herosection'
import Cardsection from '../components/cardsection'
import Vision from '../components/Vision'
import Footer from '../components/Footer'
import OTPModal from "../components/OTPModal"

import "./responsive.css"
import MobileTopNav from "../components/MobileTopNav"
import MobileBottomNav from "../components/MobileBottomNav"
import FloatingPriceTag from "../components/FloatingPriceTag"
import Footer2 from "../components/Footer2"
import EmailVerificationModal from "../components/EmailVerificationModal"




const Homepage = () => {
  const [showOTPModal, setShowOTPModal] = useState(false)

  // Show OTP modal when website opens
  useEffect(() => {
    if (!sessionStorage.getItem("otpModalShown")) {
      const timer = setTimeout(() => {
        setShowOTPModal(true)
        sessionStorage.setItem("otpModalShown", "true")
      }, 1000) // Show after 1 second for better UX

      return () => clearTimeout(timer)
    }
  }, [])

  const handleCloseModal = () => {
    setShowOTPModal(false)
  }

  return (
    <div className="homepage">
      {/* Desktop Navbar - Hidden on mobile */}
      {/* <div className="desktop-only">
        <Navbar />
      </div> */}

      {/* Mobile Top Navigation - Only visible on mobile */}
      {/* <MobileTopNav /> */}

      {/* Main content with proper spacing for mobile navbars */}
      <div className="main-content">
        <Herosection />
        <Cardsection />
        
        <Vision />
      </div>

      {/* Desktop Footer - Hidden on mobile */}
      {/* <div className="desktop-only">
        <Footer />
        <Footer2></Footer2>
      </div> */}

      {/* Mobile Bottom Navigation - Only visible on mobile */}
      {/* <MobileBottomNav />
      <FloatingPriceTag /> */}

      {/* OTP Modal */}
      {/* <OTPModal isOpen={showOTPModal} onClose={handleCloseModal} /> */}
       <EmailVerificationModal isOpen={showOTPModal} onClose={handleCloseModal} />
    </div>
  )
}

export default Homepage