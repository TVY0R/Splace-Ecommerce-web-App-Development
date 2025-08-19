import React from "react";
import { useNavigate } from "react-router-dom";
import logo from '../assets/logo.png';
import success from '../assets/success.png';

const ResetSuccess: React.FC = () => {
  const navigate = useNavigate();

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

        <div className="form-box">
        <div className="new-form-container">
        <h2 className="form-title">Password reset successful!
        </h2>
        <div className="image-container">
      <img
        src={success}
        alt="Reset Success"
        className="email-icon"
      />
    </div>
    </div>
    </div>

        <button
          onClick={() => navigate("/")}
          className="submit-btn">
          Go back to Login
        </button>
      </div>
    </div>
  );
};

export default ResetSuccess;
