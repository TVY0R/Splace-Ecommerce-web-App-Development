import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import "./index.css";

import Login from "./components/Login";
import GoogleLoginPage from "./components/GoogleLoginPage";
import AppleLoginPage from "./components/AppleLoginPage";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import CheckEmailPage from "./components/CheckEmailPage";
import VerifyCodePage from "./components/VerifyCode";
import ResetSuccess from "./components/ResetSuccess";

const GOOGLE_CLIENT_ID = "291887019849-r1a088uaf76g14jim161o645hpllgro0.apps.googleusercontent.com"; 

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
   <React.StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <BrowserRouter>
        <Routes>
          {/* Default route */}
          <Route path="/" element={<Login />} />

          {/* Google login page */}
          <Route path="/google-login" element={<GoogleLoginPage />} />
          <Route path="/apple-login" element={<AppleLoginPage />} />
          <Route path="/forgot-password" element={<ForgotPassword/>} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/reset-success" element={<ResetSuccess />} />
          <Route path="/check-email" element={<CheckEmailPage />} />
          <Route path="/verify-code" element={<VerifyCodePage />} />
        </Routes>
      </BrowserRouter>
    </GoogleOAuthProvider>
    </React.StrictMode>
);