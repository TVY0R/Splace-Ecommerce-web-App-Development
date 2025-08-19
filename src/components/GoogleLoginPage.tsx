import React, { useEffect, useState } from "react";
import { useGoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

type GoogleProfile = {
  sub: string;
  name: string;
  email: string;
  picture: string;
};

const GoogleLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<GoogleProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);


  const login = useGoogleLogin({
    scope: "openid profile email",
    onSuccess: async (tokenResponse) => {
      try {
      
        if (Math.random() < 0.3) {
          throw new Error("Simulated random login error. Please retry.");
        }

        const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });

        if (!res.ok) throw new Error("Failed to fetch user info");

        const data = (await res.json()) as GoogleProfile;
        setProfile(data);
        localStorage.setItem("splace_user", JSON.stringify(data));
        setLoading(false);
      } catch (e: any) {
        setErr(e?.message || "Something went wrong");
        setLoading(false);
      }
    },
    onError: (errorResponse) => {
      console.error("Google login error:", errorResponse);

      let message = "Google login failed. Please try again.";
      const errorCode = (errorResponse as { error?: string })?.error;

      if (errorCode === "popup_closed_by_user") {
        message = "You closed the sign-in popup. Please try again.";
      } else if (errorCode === "access_denied") {
        message = "Access denied. Please allow permissions to continue.";
      }

      setErr(message);
      setLoading(false);
    },
  });

  
  useEffect(() => {
    login();
  }, []);

  return (
    <div className="other-container">
      <div className="other-form-container">
        <div className="logo-container">
          <img src={logo} alt="Splace Logo" className="logo" />
        </div>

        {/* Loading */}
        {loading && !err && !profile && (
          <>
            <div className="connecting">Connecting to Google…</div>
            <p className="form-subtitle">Please choose your Google account.</p>
          </>
        )}

        {/* Error */}
        {err && (
          <>
            <h2 className="other-form-title">Sign in with Google</h2>
            <p className="error-message">{err}</p>
            <button
              onClick={() => {
                setErr(null);
                setLoading(true);
                login(); // retry login
              }}
              className="error-handling"
            >
              Try Again
            </button>
          </>
        )}

        {/* Success */}
        {profile && (
          <>
            <div className="login-header">
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="google"
              />
              <span>Use Splace with google.com</span>
            </div>

            <div className="user-info">
              <img src={profile.picture} alt={profile.name} className="user-avatar" />
              <div className="text-left">
                <p className="profile-name">{profile.name}</p>
                <p className="form-subtitle">{profile.email}</p>
              </div>
            </div>

            <button className="submit-btn" onClick={() => navigate("/HomePage")}>
              Continue as {profile.name.split(" ")[0]}
            </button>

            <p className="disclaimer">
              To continue google.com will share your name, email address and
              profile picture with this site. See this site’s{" "}
              <a href="#" className="privacy-policy">privacy policy</a> and{" "}
              <a href="#" className="privacy-policy">terms of service</a>.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default GoogleLoginPage;
