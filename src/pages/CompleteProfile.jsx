import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './responsive.css';
import { getApiUrl, ENDPOINTS } from '../config/api';

const CompleteProfile = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  
  const [formData, setFormData] = useState({
    phone: '',
    role: 'customer',
    gender: '',
    tailorType: '',
    businessName: '',
    businessAddress: {
      street: '',
      landmark: '',
      city: '',
      state: '',
      pincode: '',
    },
    address: {
      street: '',
      landmark: '',
      city: '',
      state: '',
      pincode: '',
    },
    pickupDelivery: false,
    services: []
  });

  useEffect(() => {
    // Check if user came from Google OAuth
    if (!location.state?.fromGoogle) {
      navigate('/');
      return;
    }

    // Get user info from localStorage
    const userInfo = localStorage.getItem('user');
    if (userInfo) {
      const user = JSON.parse(userInfo);
      setFormData(prev => ({
        ...prev,
        role: user.role || 'customer'
      }));
    }
  }, [location.state, navigate]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.phone || !formData.gender) {
      setMessage('Please fill in all required fields.');
      return;
    }

    if (formData.role === 'tailor' && !formData.businessName) {
      setMessage('Business name is required for tailors.');
      return;
    }

    if (formData.role === 'customer' && !formData.address.city) {
      setMessage('Address is required for customers.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(getApiUrl(ENDPOINTS.COMPLETE_GOOGLE_PROFILE), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        setMessage('Profile completed successfully!');
        // Update localStorage with new user info
        const userInfo = JSON.parse(localStorage.getItem('user') || '{}');
        localStorage.setItem('user', JSON.stringify({
          ...userInfo,
          ...result.data.user
        }));
        
        // Redirect to home after a short delay
        setTimeout(() => {
          navigate('/', { replace: true });
          window.location.reload();
        }, 2000);
      } else {
        setMessage(result.message || 'Failed to complete profile.');
      }
    } catch (error) {
      setMessage('Network error. Please try again.');
    }

    setLoading(false);
  };

  return (
    <div className="complete-profile-container">
      <div className="complete-profile-content">
        <h1>Complete Your Profile</h1>
        <p>Please provide the following information to complete your account setup.</p>

        {message && (
          <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="complete-profile-form">
          {/* Phone Number */}
          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Enter your phone number"
              required
            />
          </div>

          {/* Role Selection */}
          <div className="form-group">
            <label htmlFor="role">I am a *</label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              required
            >
              <option value="customer">Customer</option>
              <option value="tailor">Tailor</option>
            </select>
          </div>

          {/* Gender */}
          <div className="form-group">
            <label htmlFor="gender">Gender *</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleInputChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Tailor-specific fields */}
          {formData.role === 'tailor' && (
            <>
              <div className="form-group">
                <label htmlFor="tailorType">Tailor Type *</label>
                <select
                  id="tailorType"
                  name="tailorType"
                  value={formData.tailorType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Tailor Type</option>
                  <option value="Gents Tailor">Gents Tailor</option>
                  <option value="Ladies Tailor">Ladies Tailor</option>
                  <option value="Kids Tailor">Kids Tailor</option>
                  <option value="Unisex Tailor">Unisex Tailor</option>
                  <option value="Bridal Specialist">Bridal Specialist</option>
                  <option value="Formal Wear Specialist">Formal Wear Specialist</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="businessName">Business Name *</label>
                <input
                  type="text"
                  id="businessName"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleInputChange}
                  placeholder="Enter your business name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Business Address *</label>
                <input
                  type="text"
                  name="businessAddress.street"
                  value={formData.businessAddress.street}
                  onChange={handleInputChange}
                  placeholder="Street Address"
                />
                <input
                  type="text"
                  name="businessAddress.landmark"
                  value={formData.businessAddress.landmark}
                  onChange={handleInputChange}
                  placeholder="Landmark (optional)"
                />
                <input
                  type="text"
                  name="businessAddress.city"
                  value={formData.businessAddress.city}
                  onChange={handleInputChange}
                  placeholder="City *"
                  required
                />
                <input
                  type="text"
                  name="businessAddress.state"
                  value={formData.businessAddress.state}
                  onChange={handleInputChange}
                  placeholder="State *"
                  required
                />
                <input
                  type="text"
                  name="businessAddress.pincode"
                  value={formData.businessAddress.pincode}
                  onChange={handleInputChange}
                  placeholder="Pincode *"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    name="pickupDelivery"
                    checked={formData.pickupDelivery}
                    onChange={handleInputChange}
                  />
                  Offer pickup and delivery service
                </label>
              </div>
            </>
          )}

          {/* Customer-specific fields */}
          {formData.role === 'customer' && (
            <div className="form-group">
              <label>Delivery Address *</label>
              <input
                type="text"
                name="address.street"
                value={formData.address.street}
                onChange={handleInputChange}
                placeholder="Street Address"
              />
              <input
                type="text"
                name="address.landmark"
                value={formData.address.landmark}
                onChange={handleInputChange}
                placeholder="Landmark (optional)"
              />
              <input
                type="text"
                name="address.city"
                value={formData.address.city}
                onChange={handleInputChange}
                placeholder="City *"
                required
              />
              <input
                type="text"
                name="address.state"
                value={formData.address.state}
                onChange={handleInputChange}
                placeholder="State *"
                required
              />
              <input
                type="text"
                name="address.pincode"
                value={formData.address.pincode}
                onChange={handleInputChange}
                placeholder="Pincode *"
                required
              />
            </div>
          )}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Completing Profile...' : 'Complete Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CompleteProfile;
