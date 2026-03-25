"use client"

import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react" // Import React and hooks
import Homepage from "./pages/Homepage"
import PricingPage from "./pages/PricingPage"
import Detailcard from "./pages/detailcard"
import Subcription from "./pages/Subcription"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Footer2 from "./components/Footer2"
import ProfilePage from "./pages/ProfilePage"
import MobileTopNav from "./components/MobileTopNav"
import MobileBottomNav from "./components/MobileBottomNav"
import FloatingPriceTag from "./components/FloatingPriceTag"
import Tailordetail from "./pages/Tailordetail"
import Vddashboard from "./pages/vddashboard"
import AdminLogin from "./components/AdminLogin"
import Admindash from "./pages/Admindash"
import Admintailor from "./pages/Admintailor"
import "./pages/responsive.css"
import Termspage from "./pages/Termspage"
import Privacypage from "./pages/Privacypage"
import Refundpage from "./pages/Refundpage"
import Contactpage from "./pages/Contactpage"
import VerifyEmail from "./components/VerifyEmail"
import ScrollToTop from "./components/ScrollToTop"
import EmailVerificationModal from "./components/EmailVerificationModal" // Import the new modal
import Aboutuspage from "./pages/Aboutuspage"
import Resetpass from "./pages/Resetpass"
import GoogleAuthCallback from "./pages/GoogleAuthCallback"
import CompleteProfile from "./pages/CompleteProfile"

const AppContent = () => {
  const location = useLocation()
  const navigate = useNavigate() // Initialize useNavigate
  const [showEmailVerificationModal, setShowEmailVerificationModal] = useState(false)

  const isVendorDashboard = location.pathname === "/vd"
  const isAdmindash = location.pathname === "/admindash"
  const isAdmintail = location.pathname === "/admintail"

  useEffect(() => {
    if (location.pathname === "/login") {
      setShowEmailVerificationModal(true)
    } else {
      setShowEmailVerificationModal(false)
    }
  }, [location.pathname])

  const handleCloseEmailVerificationModal = () => {
    setShowEmailVerificationModal(false)
    // Optionally navigate back or to home if the modal is closed
    // This prevents the /login URL from persisting if it's purely for the modal
    if (location.pathname === "/login") {
      navigate(-1) // Go back to the previous page
      // Or navigate('/') to go to the homepage: navigate('/')
    }
  }

  return (
    <div className="app-layout">
      <ScrollToTop />

      <div className="desktop-only">{!isVendorDashboard && !isAdmindash && !isAdmintail && <Navbar />}</div>

      {!isVendorDashboard && !isAdmindash && !isAdmintail && <MobileTopNav />}

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/about" element={<Aboutuspage />} />
          <Route path="/price" element={<PricingPage />} />
          <Route path="/detail" element={<Detailcard />} />
          <Route path="/sub" element={<Subcription />} />
          <Route path="/vd" element={<Vddashboard />} />
          <Route path="/vendor" element={<Tailordetail />} />
          <Route path="/admindash" element={<Admindash />} />
          <Route path="/admintail" element={<Admintailor />} />
          <Route path="/adminlog" element={<AdminLogin />} />
          <Route path="/profile/:id" element={<ProfilePage />} />
          <Route path="/terms" element={<Termspage />} />
          <Route path="/refund" element={<Refundpage />} />
          <Route path="/privacy" element={<Privacypage />} />
          <Route path="/verify-email/:id" element={<VerifyEmail />} />
          <Route path="/contact" element={<Contactpage />} />
          <Route path="/login" element={null} /> {/* This route will trigger the modal */}
          <Route path="/reset-password/:token" element={<Resetpass />} />
          <Route path="/google-auth-callback" element={<GoogleAuthCallback />} />
          <Route path="/complete-profile" element={<CompleteProfile />} />
        </Routes>
      </main>

      <div >
        {!isVendorDashboard && !isAdmintail && !isAdmindash && (
          <>
            <Footer />
            <Footer2 />
          </>
        )}
      </div>

      {!isVendorDashboard && !isAdmintail && !isAdmindash && <MobileBottomNav />}
      <FloatingPriceTag />

      {/* Email Verification Modal */}
      <EmailVerificationModal isOpen={showEmailVerificationModal} onClose={handleCloseEmailVerificationModal} />
    </div>
  )
}

const App = () => (
  <Router>
    <AppContent />
  </Router>
)

export default App
