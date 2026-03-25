// API Configuration for Tailorix
// Change this to switch between localhost and production

const API_CONFIG = {
  // For localhost testing, use:
  // BASE_URL: "http://localhost:5000",
  
  // For production, use:
  BASE_URL: "https://dashboard.tailorix.in",
  
  // API endpoints
  ENDPOINTS: {
    // Auth endpoints
    LOGIN: "/api/auth/login",
    REGISTER: "/api/auth/register",
    GOOGLE_OAUTH: "/api/auth/google",
    VERIFY_OTP: "/api/auth/verify-otp",
    RESEND_OTP: "/api/auth/resend-otp",
    FORGOT_PASSWORD: "/api/auth/forgot-password",
    RESET_PASSWORD: "/api/auth/reset-password",
    PROFILE: "/api/auth/profile",
    COMPLETE_GOOGLE_PROFILE: "/api/auth/complete-google-profile",
    
    // Other endpoints
    CONTACT: "/api/contact",
    TAILORS: "/api/tailors",
    FAVORITES: "/api/favorites",
    BOOKINGS: "/api/bookings",
    PAYMENT: "/api/payment",
  }
};

// Helper function to get full API URL
export const getApiUrl = (endpoint) => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Export ENDPOINTS separately for direct access
export const ENDPOINTS = API_CONFIG.ENDPOINTS;

// Export the config for direct access
export default API_CONFIG;
