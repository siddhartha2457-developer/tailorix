import React from 'react'
import heroimg from '../assets/imagess/herobane.jpg'
import './Herosection.css'
import { Link } from "react-router-dom"
const Herosection = () => {
  return (<>
    <div className='hero-section'>
        <img src={heroimg} alt='women empowerment'></img>

       

  <div className="gradient-overlay"></div>
  <div className="overlay-text">Women Empowerment
   <Link to="/price" className='hero-button' style={ {textDecoration: "none",
              color: "inherit"}}>
            Join Now
          </Link>
  </div>

        
    </div>
    </>
  )
}

export default Herosection