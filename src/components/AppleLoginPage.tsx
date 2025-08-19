import React, { useState } from "react";
import { FaApple } from "react-icons/fa";
import logo from "../assets/logo.png";

const AppleLoginPage: React.FC = () => {
  const [status, setStatus] = useState<"login" | "error" | "success">("login");

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md text-center">
        
        {/* Logos */}
        <div className="flex justify-center items-center space-x-2 mb-6">
          <FaApple className="text-3xl" />
          <span className="text-gray-400">↔</span>
          <img src={logo} alt="Splace Logo" className="h-10" />
        </div>

        
        {status === "login" && (
          <>
            <h2 className="text-xl font-semibold mb-6 text-gray-800">
              Use your Apple account to log in to{" "}
              <span className="text-gray-800">Splace</span>
            </h2>

            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 mb-6"
            />

            <p className="text-sm text-left font-montserrat text-gray-600 mb-8">
              In logging in with Apple, information about your interactions with
              Apple and this device may be used by Apple to prevent fraud.
            </p>

            <div className="flex justify-between space-x-2">
              <button className="flex-1 border border-purple-600 text-purple-600 font-medium py-2 rounded-lg hover:bg-purple-50">
                Back
              </button>
              <button className="flex-1 bg-gray-100 text-gray-600 font-medium py-2 rounded-lg hover:bg-gray-200">
                Cancel
              </button>
              <button
                onClick={() => setStatus("error")} // simulate error
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-medium py-2 rounded-lg hover:opacity-90"
              >
                Continue
              </button>
            </div>
          </>
        )}

        {status === "error" && (
          <>
            <h2 className="error-message">
              Something went wrong
            </h2>
            <p className="error-message">
              The login attempt could not be completed. Please try again.
            </p>
            <button
              onClick={() => setStatus("login")}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-medium py-2 rounded-lg hover:opacity-90"
            >
              Try Again
            </button>
          </>
        )}

        {status === "success" && (
          <>
            <h2 className="text-xl font-semibold mb-6 text-gray-800">
              Signed in as <span className="text-purple-600">John Appleseed</span>
            </h2>
            <button
              className="submit-btn"
            >
              Continue
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default AppleLoginPage;
