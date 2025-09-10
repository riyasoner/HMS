import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import endpoints from "../api/endPoints";
import useApi from "../hooks/useApi";
import { toast } from "react-toastify";

const Forget = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { post } = useApi();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await post(endpoints.forgetPassword, { email });
      toast.success(response.message || "Reset link sent successfully");
      setTimeout(() => {
        navigate(-1);
      }, 1500);
    } catch (error) {
      toast.error(error?.message || "Something went wrong. Try again.");
    }
  };

  return (
     <div className="container">
      <div className=" d-flex align-items-center " style={{marginLeft:"150px"}} >
        <div className="shadow p-4 rounded bg-white" style={{ width: "100%", maxWidth: "500px" }}>
          <div className="text-center mb-4">
            {/* <img
              src="https://i.ibb.co/1fzryCGk/LOGO.png"
              alt="Logo"
              style={{ width: "120px" }}
            /> */}
          </div>

          <form onSubmit={handleLogin}>
            <h2 className="text-center mb-4">Forgot Password</h2>

            <div className="mb-3">
              <input
                type="email"
                className="form-control p-3 rounded-pill"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ color: "#578e7e" }}
              />
            </div>

            <div className="mb-3">
              <button
                type="submit"
                className="w-100 py-2 px-4 login-btn rounded-pill shadow-sm btn btn-primary"
              >
                Forgot Password
              </button>
            </div>

            <div className="text-center">
              <button
                type="button"
                className="btn btn-link text-decoration-none"
                onClick={() => navigate(-1)}
              >
               ← Back to Login
              </button>
            </div>
          </form>
        </div>
      </div>
      </div>
    
  );
};

export default Forget;
