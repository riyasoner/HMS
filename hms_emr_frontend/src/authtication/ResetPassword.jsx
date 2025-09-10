import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import endpoints from "../api/endPoints";
import useApi from "../hooks/useApi";
import { toast } from "react-toastify";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const { post } = useApi();

  const handleReset = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const response = await post(`${endpoints.resetPassword}?token=${token}`, {
        newPassword: password,
      });

      toast.success(response.message || "Password reset successful");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      toast.error(error?.message || "Failed to reset password");
    }
  };

  return (
   
      <div className="d-flex align-items-center " style={{marginLeft:"150px"}}>
        <div className="shadow p-4 rounded bg-white" style={{ width: "100%", maxWidth: "400px" }}>
          <div className="text-center mb-4">
            {/* <img
              src="https://i.ibb.co/1fzryCGk/LOGO.png"
              alt="Logo"
              style={{ width: "120px" }}
            /> */}
          </div>

          <form onSubmit={handleReset}>
            <h2 className="text-center mb-4">Reset Password</h2>

            <div className="mb-3">
              <input
                type="password"
                className="form-control p-3 rounded-pill"
                placeholder="New Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control p-3 rounded-pill"
                placeholder="Confirm New Password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-100 py-2 px-4 login-btn rounded-pill shadow-sm btn btn-primary"
            >
              Reset Password
            </button>

            <div className="text-center mt-3">
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="btn btn-link text-decoration-none"
              >
                ← Back to Login
              </button>
            </div>
          </form>
        </div>
      </div>
    
  );
};

export default ResetPassword;
