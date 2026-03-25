"use client"

import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
import TailorProfile from "../components/TailorProfile"
import MobileTailorProfile from "../components/MobileTailorProfile"

const ProfilePage = () => {
  const { id } = useParams()
  const [tailor, setTailor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const API_BASE_URL ="https://dashboard.tailorix.in/api"

  useEffect(() => {
    const fetchTailorDetails = async () => {
      try {
        setLoading(true)
        const response = await fetch(`${API_BASE_URL}/customer/tailors/${id}`, {
          headers: {
            "Content-Type": "application/json",
            ...(localStorage.getItem("token") && {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            }),
          },
        })

        if (response.ok) {
          const data = await response.json()
          const tailorRaw = data.data.tailor
          const transformedTailor = {
            id: tailorRaw._id,
            name: tailorRaw.businessName || `${tailorRaw.firstName} ${tailorRaw.lastName}`,
            // rating: typeof tailorRaw.rating?.average === "number" ? tailorRaw.rating.average : 0,
            // ratingCount: tailorRaw.rating?.count || 0,
            cardimg: tailorRaw.profileImage || null,
            businessAddress: tailorRaw.businessAddress,
            location: tailorRaw.location,
            subscription: tailorRaw.subscription,
            experience: tailorRaw.experience,
            specializations: tailorRaw.specializations,
            services: tailorRaw.services,
            pickupDelivery: tailorRaw.pickupDelivery,
            workPhotos: tailorRaw.workPhotos,
            totalOrders: tailorRaw.totalOrders,
            totalEarnings: tailorRaw.totalEarnings,
            loginCount: tailorRaw.loginCount,
            isVerified: tailorRaw.isVerified,
            createdAt: tailorRaw.createdAt,
            updatedAt: tailorRaw.updatedAt,
            // Add any other fields you need
            reviews: data.data.reviews || [],
            hasActiveSubscription: data.data.hasActiveSubscription || false,
            // Spread the rest if needed
            ...tailorRaw,
          }
          setTailor(transformedTailor)
        } else {
          setError("Tailor not found")
        }
      } catch (err) {
        setError("Failed to load tailor details")
        console.error("Error fetching tailor:", err)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchTailorDetails()
    }
  }, [id])

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            border: "4px solid #f3f3f3",
            borderTop: "4px solid #e91e63",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
          }}
        ></div>
        <p>Loading tailor profile...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <h2>Error</h2>
        <p>{error}</p>
        <button
          onClick={() => window.history.back()}
          style={{
            background: "#e91e63",
            color: "white",
            border: "none",
            padding: "12px 24px",
            borderRadius: "25px",
            cursor: "pointer",
          }}
        >
          Go Back
        </button>
      </div>
    )
  }

  if (!tailor) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <div>Tailor not found</div>
      </div>
    )
  }

  return (
    <>
      <div className="desktop-only">
        <TailorProfile tailorData={tailor} />
      </div>
      <div className="mobile-only">
        <MobileTailorProfile tailorData={tailor} />
      </div>
    </>
  )
}

export default ProfilePage
