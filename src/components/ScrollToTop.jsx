"use client"

import { useEffect } from "react"
import { useLocation } from "react-router-dom"

/**
 * Component that scrolls the window to the top whenever the route changes.
 * This is useful in single-page applications to ensure a consistent user experience
 * when navigating between different "pages."
 */
const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0)
  }, [pathname]) // Re-run effect whenever the pathname changes

  return null // This component doesn't render anything
}

export default ScrollToTop
