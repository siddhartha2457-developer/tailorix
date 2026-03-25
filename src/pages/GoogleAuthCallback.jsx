import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import EmailVerificationModal from '../components/EmailVerificationModal';
// <CHANGE> Fixed CSS import path
import './responsive.css';

const GoogleAuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('processing');
  const [error, setError] = useState('');
  const [showPhoneModal, setShowPhoneModal] = useState(false);

  useEffect(() => {
    const token = searchParams.get('token');
    const userId = searchParams.get('userId');
    const email = searchParams.get('email');
    const firstName = searchParams.get('firstName');
    const lastName = searchParams.get('lastName');
    const role = searchParams.get('role');
    const isGoogleUser = searchParams.get('isGoogleUser');
    const requiresProfileCompletion = searchParams.get('requiresProfileCompletion');

    if (token && userId) {
      // Store the token
      localStorage.setItem('token', token);
      
      // Store user info
      localStorage.setItem('user', JSON.stringify({
        id: userId,
        email,
        firstName,
        lastName,
        role,
        isGoogleUser,
        requiresProfileCompletion
      }));

      setStatus('success');

      // Redirect based on profile completion status
      if (requiresProfileCompletion === 'true') {
        // Show phone collection modal
        setShowPhoneModal(true);
      } else {
        // Profile is complete, redirect to home
        setTimeout(() => {
          navigate('/', { replace: true });
          window.location.reload();
        }, 2000);
      }
    } else {
      setStatus('error');
      setError('Authentication failed. Please try again.');
    }
  }, [searchParams, navigate]);

  if (status === 'processing') {
    return (
      <div className="google-callback-container">
        <div className="google-callback-content">
          <div className="loading-spinner"></div>
          <h2>Completing Google Sign In...</h2>
          <p>Please wait while we set up your account.</p>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="google-callback-container">
        <div className="google-callback-content">
          <div className="error-icon">❌</div>
          <h2>Authentication Failed</h2>
          <p>{error}</p>
          <button 
            onClick={() => navigate('/')} 
            className="retry-button"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="google-callback-container">
        <div className="google-callback-content">
          {/* <CHANGE> Added pink spinner with updated text */}
          <div className="loading-spinner pink-spinner"></div>
          <h2>Setting up your account...</h2>
          <p>Please wait while we complete the setup.</p>
        </div>
      </div>
      
      {showPhoneModal && (
        <EmailVerificationModal 
          isOpen={showPhoneModal} 
          onClose={() => setShowPhoneModal(false)}
          initialMode="google-phone"
        />
      )}
    </>
  );
};

export default GoogleAuthCallback;
