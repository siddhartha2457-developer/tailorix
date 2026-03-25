import React from 'react'
import VendorDashboard from '../components/VendorDashboard'
import MobileVendorDashboard from '../components/MobileVendorDashboard'



const Vddashboard = () => {
  return (
    <>
      <style>
        {`
          .desktop-only { display: block; }
          .mobile-only { display: none; }
          @media (max-width: 768px) {
            .desktop-only { display: none !important; }
            .mobile-only { display: block; }
          }
        `}
      </style>
      <div className="desktop-only">
        <VendorDashboard />
      </div>
      <div className="mobile-only">
        <MobileVendorDashboard />
        
      </div>
    </>

    
  )
}

export default Vddashboard