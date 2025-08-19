import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from '../assets/logo.png';

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      setError("Please enter your email");
      return;
    }

    setError("");
    
    navigate("/check-email");
  };
  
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
          <h2 className="other-form-title">Forgot Password?</h2>
          <div>
            <p className="form-subtitle">Enter your email address and we will <br/>send you a code to reset your password</p>
          </div>
          </div>
    </div>


        <form onSubmit={handleSubmit} className="submit-space">
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="holder"
          />
          {error && <p className="error">{error}</p>}
          <button
            type="submit"
            className="submit-btn"
          >
            Send 
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
