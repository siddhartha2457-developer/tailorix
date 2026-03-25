// API utility functions for your frontend
const API_BASE_URL = import.meta.env.VITE_API_URL || "https://dashboard.tailorix.in"

export const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`

  const defaultOptions = {
    headers: {
      "Content-Type": "application/json",
    },
  }

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  }

  try {
    const response = await fetch(url, config)
    const data = await response.json()
    return data
  } catch (error) {
    console.error("API call failed:", error)
    throw error
  }
}

// Email verification API calls
export const verifyEmailAPI = async (token) => {
  return apiCall(`/api/auth/verify-email/${token}`)
}

export const resendVerificationAPI = async (email) => {
  return apiCall("/api/auth/resend-verification", {
    method: "POST",
    body: JSON.stringify({ email }),
  })
}
