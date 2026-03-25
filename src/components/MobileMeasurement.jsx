"use client"

import { useState, useEffect } from "react"
import "./MobileMeasurement.css"

const MobileMeasurement = ({ onClose, onBack, gender = "Male" }) => {
  const [measurements, setMeasurements] = useState({
    // Common measurements
    height_feet: "",
    height_inches: "",
    // Male measurements
    neck: "",
    shoulder_width: "",
    chest: "",
    waist: "",
    arm_hole: "",
    bicep: "",
    muri: "",
    sleeve_length: "",
    bottom_length: "",
    hip: "",
    thigh_round: "",
    knee_round: "",
    crotch: "",
    ankle: "",
    // Female measurements
    cross_front: "",
    cross_back: "",
    font_neck_depth: "",
    back_neck_depth: "",
    apex_to_apex: "",
    shoulder_to_apex: "",
    dart_point: "",
    bust: "",
    above_bust: "",
    below_bust: "",
  })

  // Load measurements from localStorage on component mount
  useEffect(() => {
    const savedMeasurements = localStorage.getItem(`measurements_${gender.toLowerCase()}`)
    if (savedMeasurements) {
      setMeasurements(JSON.parse(savedMeasurements))
    }
  }, [gender])

  const handleInputChange = (field, value) => {
    setMeasurements((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSave = () => {
    // Save to localStorage
    localStorage.setItem(`measurements_${gender.toLowerCase()}`, JSON.stringify(measurements))
    console.log("Measurements saved to localStorage:", measurements)

    // Show success message (optional)
    alert("Measurements saved successfully!")

    if (onClose) onClose()
  }

  // Male measurements configuration with body part icons
  const maleMeasurements = [
    {
      key: "height_feet",
      label: "Your Height in Feet",
      unit: "Inches",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2v20M8 6h8M8 18h8" />
        </svg>
      ),
    },
    {
      key: "neck",
      label: "Neck Round in inches",
      unit: "",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="8" r="3" />
          <path d="M12 11v2" />
        </svg>
      ),
    },
    {
      key: "shoulder_width",
      label: "Shoulder Width in inches",
      unit: "",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 8h12M9 8v8M15 8v8" />
        </svg>
      ),
    },
    {
      key: "chest",
      label: "Bust in Inches",
      unit: "",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8 10h8M8 10v6h8v-6" />
        </svg>
      ),
    },
    {
      key: "above_bust",
      label: "Above bust in Inches",
      unit: "",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8 8h8M8 8v4h8v-4" />
        </svg>
      ),
    },
    {
      key: "below_bust",
      label: "Below bust in Inches",
      unit: "",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8 12h8M8 12v4h8v-4" />
        </svg>
      ),
    },
    {
      key: "waist",
      label: "Your Height in Feet",
      unit: "",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2v20M8 6h8M8 18h8" />
        </svg>
      ),
    },
    {
      key: "hip",
      label: "Your Height in Feet",
      unit: "",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2v20M8 6h8M8 18h8" />
        </svg>
      ),
    },
    {
      key: "thigh_round",
      label: "Your Height in Feet",
      unit: "",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2v20M8 6h8M8 18h8" />
        </svg>
      ),
    },
    {
      key: "ankle",
      label: "Your Height in Feet",
      unit: "",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2v20M8 6h8M8 18h8" />
        </svg>
      ),
    },
  ]

  const renderMeasurementField = (measurement, index) => {
    return (
      <div key={`${measurement.key}_${index}`} className="mobile-measurement-field">
        <div className="mobile-measurement-label">
          <span>{measurement.label}</span>
          <span className="mobile-measurement-unit">{measurement.unit || "Inches"}</span>
        </div>
        <div className="mobile-measurement-input-row">
          <div className="mobile-body-icon">{measurement.icon}</div>
          <div className="mobile-input-container">
            <input
              type="number"
              className="mobile-measurement-input"
              placeholder="00"
              value={measurements[measurement.key] || ""}
              onChange={(e) => handleInputChange(measurement.key, e.target.value)}
            />
          </div>
          <div className="mobile-edit-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 1v6m0 6v6" />
              <path d="m21 12-6 0m-6 0-6 0" />
            </svg>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mobile-measurement-overlay">
      <div className="mobile-measurement-container">
        {/* Header */}
        <div className="mobile-measurement-header">
          <button className="mobile-back-button" onClick={onBack}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6"></polyline>
            </svg>
          </button>
          <h2 className="mobile-measurement-title">Measurement</h2>
          <button className="mobile-save-button" onClick={handleSave}>
            Save
          </button>
        </div>

        {/* Measurements List */}
        <div className="mobile-measurements-list">
          {maleMeasurements.map((measurement, index) => renderMeasurementField(measurement, index))}
        </div>
      </div>
    </div>
  )
}

export default MobileMeasurement
