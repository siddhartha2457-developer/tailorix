import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Homepage from './pages/Homepage.jsx'
// import Detailcard from './pages/detailcard.jsx'
import PricingPage from './pages/PricingPage.jsx'


createRoot(document.getElementById('root')).render(
  <>
    {/* <Detailcard></Detailcard> */}
    <App />
    {/* <Homepage></Homepage> */}
    {/* <PricingPage></PricingPage> */}
 </> ,
)
