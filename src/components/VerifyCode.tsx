import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

const VerifyCodePage: React.FC = () => {
  const [code, setCode] = useState(["", "", "", ""]);
  const [message, setMessage] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
  let timer: ReturnType<typeof setTimeout>;
  if (resendCooldown > 0) {
    timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
  }
  return () => clearTimeout(timer);
}, [resendCooldown]);

  const handleChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < code.length - 1) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = code.join("");

    if (fullCode === "1234") {
      setMessage("Code verified!");
      setTimeout(() => {
        navigate("/reset-password");
      }, 1500);
    } else {
      setMessage("Invalid code. Try again.");
    }
  };

  const handleResend = () => {
    if (resendCooldown === 0) {
      setMessage("Verification code resent!");
      setResendCooldown(30); 
    }
  };

  return (
    <div className="other-container">
      <div className="other-form-container">
        <div className="logo-container">
          <img src={logo} alt="Splace Logo" className="logo" />
        </div>

        <h2 className="other-form-title">Verification</h2>
        <p className="form-subtitle">
          Enter the 4-digit code sent to your <br/> email address
        </p>

        <form onSubmit={handleSubmit} className="submit-space">
          <div className="code-container">
            {code.map((digit, index) => (
              <input
                key={index}
                id={`code-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                className="code-box"
              />
            ))}
          </div>

          {/* Resend Code */}
          <div className="resend-code-btn">
            {resendCooldown > 0 ? (
              <span className="resend-counter">Resend code in {resendCooldown}s</span>
            ) : (
              <button
                type="button"
                onClick={handleResend}
              >
                Resend code
              </button>
            )}
          </div>

          <button type="submit" className="submit-btn">
            Verify
          </button>
        </form>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
};

export default VerifyCodePage;