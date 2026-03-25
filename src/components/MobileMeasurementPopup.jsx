"use client"
import { useState } from "react"
import "./MobileMeasurementPopup.css"

// Import your measurement icons
import Height from "../assets/measure/height.png"
import ankle from "../assets/measure/ankle.png"
import chest from "../assets/measure/chest.png"
import crotch from "../assets/measure/crotch.png"
import btl from "../assets/measure/bottom length.png"
import bicep from "../assets/measure/bicep.png"
import hip from "../assets/measure/hip.png"
import kr from "../assets/measure/knee round.png"
import muri from "../assets/measure/muri.png"
import tr from "../assets/measure/thigh round.png"
import sl from "../assets/measure/sleeve length.png"
import sw from "../assets/measure/shoulder width.png"
import neck from "../assets/measure/neck.png"
import waist from "../assets/measure/waist.png"
import aah from "../assets/measure/arm hole.png"

const MobileMeasurementPopup = ({ onClose, onBack, gender = "Male" }) => {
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

  const handleInputChange = (field, value) => {
    setMeasurements((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSave = () => {
    console.log("Saving measurements:", measurements)
    // Add your save logic here
    onClose()
  }

  // Male measurements configuration
  const maleMeasurements = [
    { key: "height_feet", label: "Your Height in Feet", unit: "Inches", type: "height", icon: Height },
    { key: "neck", label: "Neck Round in inches", unit: "", icon: neck },
    { key: "shoulder_width", label: "Shoulder Width in inches", unit: "", icon: sw },
    { key: "chest", label: "Chest in Inches", unit: "", icon: chest },
    { key: "waist", label: "Waist in Inches", unit: "", icon: waist },
    { key: "arm_hole", label: "Arm Hole in Inches", unit: "", icon: aah },
    { key: "bicep", label: "Bicep in Inches", unit: "", icon: bicep },
    { key: "muri", label: "Muri in Inches", unit: "", icon: muri },
    { key: "sleeve_length", label: "Sleeve Length in Inches", unit: "", icon: sl },
    { key: "bottom_length", label: "Bottom Length (waist to feet) in Inches", unit: "", icon: btl },
    { key: "hip", label: "Hip in Inches", unit: "", icon: hip },
    { key: "thigh_round", label: "Thigh Round in Inches", unit: "", icon: tr },
    { key: "knee_round", label: "Knee Round in Inches", unit: "", icon: kr },
    { key: "crotch", label: "Crotch in Inches", unit: "", icon: crotch },
    { key: "ankle", label: "Ankle in Inches", unit: "", icon: ankle },
  ]

  // Female measurements configuration
  const femaleMeasurements = [
    { key: "height_feet", label: "Your Height in Feet", unit: "Inches", type: "height", icon: Height },
    { key: "cross_front", label: "Cross Front in inches", unit: "", icon: Height },
    { key: "cross_back", label: "Cross Back in inches", unit: "", icon: Height },
    { key: "font_neck_depth", label: "Font Neck Depth in inches", unit: "", icon: Height },
    { key: "back_neck_depth", label: "Back Neck Depth in inches", unit: "", icon: Height },
    { key: "apex_to_apex", label: "Apex to apex in inches", unit: "", icon: Height },
    { key: "shoulder_to_apex", label: "Shoulder to Apex in inches", unit: "", icon: Height },
    { key: "dart_point", label: "Dart Point in inches", unit: "", icon: Height },
    { key: "waist", label: "Waist in Inches", unit: "", icon: Height },
    { key: "arm_hole", label: "Arm Hole in Inches", unit: "", icon: Height },
    { key: "bicep", label: "Bicep in Inches", unit: "", icon: Height },
    { key: "muri", label: "Muri in Inches", unit: "", icon: Height },
    { key: "sleeve_length", label: "Sleeve Length in Inches", unit: "", icon: Height },
    { key: "bottom_length", label: "Bottom Length (waist to feet) in Inches", unit: "", icon: Height },
    { key: "thigh_round", label: "Thigh Round in Inches", unit: "", icon: Height },
    { key: "knee_round", label: "Knee Round in Inches", unit: "", icon: Height },
    { key: "crotch", label: "Crotch in Inches", unit: "", icon: Height },
    { key: "bust", label: "Bust in Inches", unit: "", icon: Height },
    { key: "above_bust", label: "Above bust in Inches", unit: "", icon: Height },
    { key: "below_bust", label: "Below bust in Inches", unit: "", icon: Height },
  ]

  const currentMeasurements = gender === "Male" ? maleMeasurements : femaleMeasurements

  const renderMeasurementField = (measurement) => {
    return (
      <div key={measurement.key} className="measurement-field-mspp">
        <div className="measurement-header-mspp">
          <span className="measurement-label-mspp">{measurement.label}</span>
          <span className="measurement-unit-mspp">{measurement.unit || "Inches"}</span>
        </div>
        <div className="measurement-row-mspp">
          <div className="body-icon-placeholder-mspp">
            <img src={measurement.icon || Height} style={{ height: "100%" }} alt="measurement icon" />
          </div>
          <div className="measurement-input-container-mspp">
            <input
              type="number"
              className="measurement-input-mspp"
              placeholder="00"
              value={measurements[measurement.key]}
              onChange={(e) => handleInputChange(measurement.key, e.target.value)}
            />
            <div className="measurement-edit-icon-mspp">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v6m0 6v6" />
                <path d="m21 12-6 0m-6 0-6 0" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="measurement-popup-overlay-mspp">
      <div className="measurement-popup-container-mspp">
        {/* Header */}
        <div className="measurement-popup-header-mspp">
          <button className="back-button-mspp" onClick={onBack}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6"></polyline>
            </svg>
          </button>
          <h2 className="measurement-title-mspp">Measurement</h2>
          <button className="save-button-mspp" onClick={handleSave}>
            Save
          </button>
        </div>

        {/* Measurements Form */}
        <div className="measurements-form-mspp">{currentMeasurements.map(renderMeasurementField)}</div>
      </div>
    </div>
  )
}

export default MobileMeasurementPopup
