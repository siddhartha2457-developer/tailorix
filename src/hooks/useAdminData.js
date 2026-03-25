"use client"

import { useState, useEffect, useCallback } from "react"
import adminApi from "../services/adminApi"

// Custom hook for dashboard data
export const useDashboardData = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchDashboard = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await adminApi.getDashboard()
      setData(response.data)
    } catch (err) {
      setError(err.message)
      console.error("Failed to fetch dashboard data:", err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchDashboard()
  }, [fetchDashboard])

  return { data, loading, error, refetch: fetchDashboard }
}

// Custom hook for users data
export const useUsersData = (filters = {}) => {
  const [data, setData] = useState({ users: [], pagination: {} })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await adminApi.getUsers(filters)
      setData(response.data)
    } catch (err) {
      setError(err.message)
      console.error("Failed to fetch users data:", err)
    } finally {
      setLoading(false)
    }
  }, [filters])

  const updateUserStatus = async (userId, isActive) => {
    try {
      await adminApi.updateUserStatus(userId, isActive)
      // Update local state
      setData((prev) => ({
        ...prev,
        users: prev.users.map((user) => (user._id === userId ? { ...user, isActive } : user)),
      }))
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }

  const deleteUser = async (userId) => {
    try {
      await adminApi.deleteUser(userId)
      // Remove from local state
      setData((prev) => ({
        ...prev,
        users: prev.users.filter((user) => user._id !== userId),
      }))
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  return {
    data,
    loading,
    error,
    refetch: fetchUsers,
    updateUserStatus,
    deleteUser,
  }
}

// Custom hook for bookings data
export const useBookingsData = (filters = {}) => {
  const [data, setData] = useState({ bookings: [], pagination: {} })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchBookings = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await adminApi.getBookings(filters)
      setData(response.data)
    } catch (err) {
      setError(err.message)
      console.error("Failed to fetch bookings data:", err)
    } finally {
      setLoading(false)
    }
  }, [filters])

  const updateBookingStatus = async (bookingId, status, adminNotes = "") => {
    try {
      await adminApi.updateBookingStatus(bookingId, status, adminNotes)
      // Update local state
      setData((prev) => ({
        ...prev,
        bookings: prev.bookings.map((booking) =>
          booking._id === bookingId ? { ...booking, status, adminNotes } : booking,
        ),
      }))
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [fetchBookings])

  return {
    data,
    loading,
    error,
    refetch: fetchBookings,
    updateBookingStatus,
  }
}

// Custom hook for payments data
export const usePaymentsData = (filters = {}) => {
  const [data, setData] = useState({ payments: [], pagination: {} })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchPayments = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await adminApi.getPayments(filters)
      setData(response.data)
    } catch (err) {
      setError(err.message)
      console.error("Failed to fetch payments data:", err)
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    fetchPayments()
  }, [fetchPayments])

  return { data, loading, error, refetch: fetchPayments }
}
