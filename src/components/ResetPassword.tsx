import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from '../assets/logo.png';

const ResetPassword: React.FC = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    navigate("/reset-success");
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
        <h2 className="other-form-title">Reset your Password</h2>
        <div>
        <p className="form subtitle">Type in your new password</p>
        </div>
        </div>
        </div>

        <form onSubmit={handleReset} className="submit-space">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="holder"
          />
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="holder"
          />
          <button
            type="submit"
            className="submit-btn">
            Save
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
};

export default ResetPassword;
