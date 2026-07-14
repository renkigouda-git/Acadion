import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

import { verifyOtp } from "../../services/authService";

import "./VerifyOtp.css";

function VerifyOtp() {
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");

  const [loading, setLoading] = useState(false);

  const email = localStorage.getItem("otpEmail");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await verifyOtp({
        email,
        otp,
      });

      toast.success(response);

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      toast.error(
        error.response?.data || "OTP Verification Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="verify-page">
      <Toaster position="top-right" />

      <div className="verify-card">
        <h1>Verify OTP</h1>

        <p>
          Enter OTP sent to your email
        </p>
        <div className="otp-info-message">
  After OTP verification,
  wait for admin approval email
  before login.
</div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />

          <button type="submit">
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default VerifyOtp;