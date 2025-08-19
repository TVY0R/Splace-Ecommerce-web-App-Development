import React from "react";
import {FaApple} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import logo from '../assets/logo.png';

const Login: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="login-container">
      {/* Left form side */}
      <div className="login-form-container">
        <img src={logo} alt="Splace Logo" className="logo" />
        <div className="form-box">
          <h2 className="form-title">Login to your account</h2>
          <p className="form-subtitle">please enter your login details to continue</p>
          <form className="form">
            <div className="form-group">
              <input type="email" placeholder="Email Address" className="holder"/>
            </div>
            <div className="form-group">
              <input type="password" placeholder="Password" className="holder"/>
            </div>
            <div className="forgot-password-container">
              <a href="#" className="forgot-password" onClick={() => navigate('/forgot-password')}>
                Forgot password?
              </a>
            </div>
            <button type="submit" className="submit-btn" onClick={() => navigate('/homepage')}>
              Log In
            </button>
          </form>
          <p className="signup-text">
            Don’t have an account?{" "}
            <a href="#" className="signup-link" onClick={() => navigate('/signup')}>
              Sign Up
            </a>
          </p>
      {/* Divider for social login */}
          <div className="divider">
            <span>Or</span>
          </div>
      {/* Social login buttons */}
        <div className="social-buttons">
          <button className="social-btn" onClick={() => navigate('/google-login')}>
            <img
                src="https://www.svgrepo.com/show/355037/google.svg"
                alt="Google" className="google" />
            <span className="btn text">
            Log in with Google</span>
        </button>
        <button className="social-btn" onClick={() => navigate('/apple-login')}>
              <FaApple className="social-btn-apple" />
              <span className="btn-text">Log in with Apple</span>
        </button>
        </div>
        </div>
      </div>    
      {/* Right image side */}
      <div className="login-image">
        <img
          src="/wallpaper.png"
          alt="Background Image"
        />
      </div>
    </div>
  );
};

export default Login;
