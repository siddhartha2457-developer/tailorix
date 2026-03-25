import React from 'react'
import PartnerSection from '../components/PartnerSection'
import PriceSection from '../components/PriceSection'
import Navbar from '../components/Navbar'
import Vision from '../components/Vision'
import Footer from '../components/Footer'
import Footer2 from '../components/Footer2'
import WhyPartnerSection from '../components/WhyPartnerSection'

const PricingPage = () => {
  return (
    <div style={{marginBottom:"80px"}}>
      {/* <Navbar></Navbar> */}

      <PartnerSection></PartnerSection>
      {/* <PriceSection></PriceSection> */}
      <WhyPartnerSection></WhyPartnerSection>
      <Vision></Vision>
      {/* <Footer></Footer>
      <Footer2></Footer2> */}
    </div>
  )
}

export default PricingPage