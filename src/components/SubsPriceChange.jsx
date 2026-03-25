import { useState } from "react"
import "./SubsPriceChange.css"

const plans = [
  { name: "Silver", id: "686a504084f6232954d7c099" },
  { name: "Gold", id: "686a504084f6232954d7c09a" },
]

const API_BASE_URL = "https://dashboard.tailorix.in/api"

const SubsPriceChange = () => {
  const [prices, setPrices] = useState({ Silver: "", Gold: "" })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const handleChange = (planName, value) => {
    setPrices((prev) => ({ ...prev, [planName]: value }))
  }

  const handleSubmit = async (planName) => {
    setLoading(true)
    setMessage("")
    try {
      const res = await fetch(
        `${API_BASE_URL}/admin/subscription-plans/${plans.find(p => p.name === planName).id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
          },
          body: JSON.stringify({ price: Number(prices[planName]) }),
        }
      )
      const data = await res.json()
      if (res.ok && data.success) {
        setMessage(`${planName} price updated successfully!`)
      } else {
        setMessage(data.message || "Failed to update price")
      }
    } catch (err) {
      setMessage("Network error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="subs-price-change">
      <h2>Change Subscription Prices</h2>
      {plans.map((plan) => (
        <div key={plan.id} className="subs-price-row">
          <label>
            {plan.name} Price:
            <input
              type="number"
              value={prices[plan.name]}
              onChange={e => handleChange(plan.name, e.target.value)}
              min={0}
              disabled={loading}
              placeholder={`Enter new price for ${plan.name}`}
              style={{ marginLeft: "10px", width: "120px" }}
            />
          </label>
          <button
            onClick={() => handleSubmit(plan.name)}
            disabled={loading || !prices[plan.name]}
            style={{ marginLeft: "10px" }}
          >
            Update
          </button>
        </div>
      ))}
      {message && <div className="subs-price-message">{message}</div>}
    </div>
  )
}

export default SubsPriceChange