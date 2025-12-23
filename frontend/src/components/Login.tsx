import React, { useState, useEffect, useRef } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider, RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from '../firebase';
import './Login.css';

// Extend window to include recaptchaVerifier
declare global {
  interface Window {
    recaptchaVerifier: RecaptchaVerifier | undefined;
  }
}

const Login: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [otp, setOtp] = useState('');
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const recaptchaContainerRef = useRef<HTMLDivElement>(null);

  const countryCodes = [
    { code: '+91', country: 'India' },
    { code: '+1', country: 'USA/Canada' },
    { code: '+44', country: 'UK' },
    { code: '+61', country: 'Australia' },
    { code: '+971', country: 'UAE' },
    { code: '+65', country: 'Singapore' },
  ];

  useEffect(() => {
    // Initialize reCAPTCHA verifier
    if (!window.recaptchaVerifier && recaptchaContainerRef.current) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        size: 'invisible',
        callback: () => {
          // reCAPTCHA solved
        },
        'expired-callback': () => {
          setError('reCAPTCHA expired. Please try again.');
        }
      });
    }
    
    return () => {
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = undefined;
      }
    };
  }, []);

  const handleGoogleLogin = async () => {
    setError(null);
    console.log("Attempting Google Login...");
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
      console.error("Error signing in with Google", error);
      setError(error.message || "Failed to sign in with Google");
    }
  };

  const handleSendOtp = async () => {
    setError(null);
    
    if (!phoneNumber || phoneNumber.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }

    setLoading(true);
    const fullPhoneNumber = `${countryCode}${phoneNumber}`;
    
    try {
      if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
          size: 'invisible',
        });
      }
      
      const result = await signInWithPhoneNumber(auth, fullPhoneNumber, window.recaptchaVerifier);
      setConfirmationResult(result);
      setShowOtpInput(true);
    } catch (error: any) {
      console.error("Error sending OTP", error);
      if (error.code === 'auth/invalid-phone-number') {
        setError('Invalid phone number format. Please check and try again.');
      } else if (error.code === 'auth/too-many-requests') {
        setError('Too many attempts. Please try again later.');
      } else {
        setError(error.message || 'Failed to send OTP');
      }
      // Reset reCAPTCHA on error
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = undefined;
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setError(null);
    
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    if (!confirmationResult) {
      setError('Session expired. Please request a new OTP.');
      setShowOtpInput(false);
      return;
    }

    setLoading(true);
    try {
      await confirmationResult.confirm(otp);
      // Success - onAuthStateChanged in App.tsx will handle the rest
    } catch (error: any) {
      console.error("Error verifying OTP", error);
      if (error.code === 'auth/invalid-verification-code') {
        setError('Invalid OTP. Please check and try again.');
      } else if (error.code === 'auth/code-expired') {
        setError('OTP expired. Please request a new one.');
        setShowOtpInput(false);
      } else {
        setError(error.message || 'Failed to verify OTP');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleBackToPhone = () => {
    setShowOtpInput(false);
    setOtp('');
    setError(null);
  };

  return (
    <div className="login-overlay">
      <div className="login-modal">
        <button className="close-button">×</button>
        
        <h2>Log in or sign up</h2>
        <p className="subtitle">
          Join the game to play online, track your stats, and compete on the leaderboard.
        </p>
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <button onClick={handleGoogleLogin} className="login-btn" disabled={loading}>
          <img 
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
            alt="Google" 
          />
          <span>Continue with Google</span>
        </button>

        <div className="divider">
          <span>OR</span>
        </div>

        {!showOtpInput ? (
          <>
            <div className="phone-input-container">
              <select 
                value={countryCode} 
                onChange={(e) => setCountryCode(e.target.value)}
                className="country-code-select"
                disabled={loading}
              >
                {countryCodes.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} {c.country}
                  </option>
                ))}
              </select>
              <input 
                type="tel" 
                placeholder="Phone number" 
                className="phone-input"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                disabled={loading}
                maxLength={10}
              />
            </div>
            
            <button 
              className="continue-btn" 
              onClick={handleSendOtp}
              disabled={loading || !phoneNumber}
            >
              {loading ? 'Sending OTP...' : 'Continue with Phone'}
            </button>
          </>
        ) : (
          <>
            <p className="otp-sent-message">
              OTP sent to {countryCode} {phoneNumber}
            </p>
            <input 
              type="text" 
              placeholder="Enter 6-digit OTP" 
              className="otp-input"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              disabled={loading}
              maxLength={6}
              autoFocus
            />
            
            <button 
              className="continue-btn" 
              onClick={handleVerifyOtp}
              disabled={loading || otp.length !== 6}
            >
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
            
            <button 
              className="back-btn" 
              onClick={handleBackToPhone}
              disabled={loading}
            >
              ← Change phone number
            </button>
          </>
        )}

        <div id="recaptcha-container" ref={recaptchaContainerRef}></div>
      </div>
    </div>
  );
};

export default Login;
