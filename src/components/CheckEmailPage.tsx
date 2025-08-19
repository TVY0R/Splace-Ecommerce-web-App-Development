import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from '../assets/logo.png';
import email from '../assets/email.png';

const CheckEmailPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/verify-code"); 
    }, 5000); 

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="other-container">
      <div className="other-form-container">
     <div className="logo-container">
      <img
        src={logo}
        alt="Splace Logo"
        className="logo"
      />
    </div>

    <div className="logo-container">
      <img
        src={email}
        alt="Email Icon"
        className="email-icon"
      />
    </div>

    <h2 className="other-form-title">Check in your mail!</h2>
    <p className="form-subtitle">
      We just sent you a verification code. You'll be redirected shortly.
    </p>
      </div>
    </div>
  );
};

export default CheckEmailPage;
