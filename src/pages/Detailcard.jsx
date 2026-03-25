import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import TailorGrid from '../components/TailorGrid'
import Herosection from '../components/Herosection'
import Footer2 from '../components/Footer2'
import MobileBottomNav from '../components/MobileBottomNav'
import MobileTopNav from '../components/MobileTopNav'
import "./responsive.css"

const Detailcard = () => {
  return (
    <div>
        {/* <div className="desktop-only">
        <Navbar />
      </div> */}

      {/* Mobile Top Navigation - Only visible on mobile */}
      {/* <MobileTopNav /> */}


       <div className="main-content">
        <Herosection></Herosection>
        <TailorGrid></TailorGrid>

      </div>

      
       {/* Desktop Footer - Hidden on mobile */}
      {/* <div className="desktop-only">
        <Footer />
        <Footer2></Footer2>
      </div> */}

      {/* Mobile Bottom Navigation - Only visible on mobile */}
      {/* <MobileBottomNav /> */}
    </div>
  )
}

export default Detailcard