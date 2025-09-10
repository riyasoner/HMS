import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import endpoints from "../api/endPoints";
import useApi from "../hooks/useApi";
import { toast } from "react-toastify";

const Login = () => {
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();
  const { post } = useApi();

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();


    const payload = {
      email: loginData.email,
      password: loginData.password,
    };

    try {
      const response = await post(endpoints.login, payload);


      if (response?.status) {
        setMessage({ type:"success", text: response?.message || "Login successful!" });

        // Store tokens & navigate after delay
        localStorage.setItem("authToken", response.access_token);
        localStorage.setItem("refresh_token", response.refresh_token);
        localStorage.setItem("userType", response.userType);
        localStorage.setItem("userId", response.userId)

        setTimeout(() => {
          const userType = response.userType;

          if (userType === "patient" || userType === "doctor") {
            navigate("/clinicaldashboard");
          } else if (userType === "lab") {
            navigate("/testrequests");
          } else if (userType === "pharmacist") {
            navigate("/pharmacyinfo")
          } else {
            navigate("/dashboard");
          }
        }, 2000);
      } else {

        setMessage({ text: response?.message || "Invalid email or password." });



      }
    } catch (error) {
      console.error("Login failed:", error);
      setMessage({ type: "error", text: "Login failed. Please try again." });
      toast.error("Invalid email or password. Please check your credentials.");
      navigate("/login");
    }
  };
  return (
    <main>
      <div className="login-container">
        <h1 className="fw-bold"  style={{ color: "#241C1C" }}  >
          {/* <img src="https://i.ibb.co/1fzryCGk/LOGO.png" alt="HMS" /> */}
          HMS
        </h1>

        {message && (
          <div
            className={`alert alert-${message.type} text-center`}
            style={{
              margin: "10px 0",
              padding: "10px",
              backgroundColor: message.type === "success" ? "#d4edda" : "#f8d7da",
              color: message.type === "success" ? "#155724" : "#721c24",
              border: `1px solid ${message.type === "success" ? "#c3e6cb" : "#f5c6cb"}`,
              borderRadius: "5px",
            }}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <h2 className="text-center mt-5 mb-4">LOG IN</h2>

          <div className="mb-3">
            <input
              type="email"
              className="form-control p-3 rounded-pill"
              placeholder="Email"
              required
              style={{ color: "#578e7e" }}
              value={loginData.email}
              onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
            />
          </div>
          <div className="mb-3 mt-3">
            <input
              type="password"
              className="form-control p-3 rounded-pill"
              placeholder="Password"
              required
              style={{ color: "#578e7e" }}
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
            />
          </div>
          <div className="row">
            <button type="submit" className="px-4 py-2 ms-1 login-btn shadow w-100 rounded-pill">
              Log In
            </button>
          </div>

          <Link to="/signup">
            <button
              type="button"
              className="px-4 py-2 ms-1 mt-2 btn-outline-primary w-100 rounded-pill"
              style={{ border: "2px solid black", color: "black" }}
            >
              Sign Up
            </button>
          </Link>

          <div className="d-flex justify-content-center  mt-4 mb-4">
            <Link to={"/forgotpassword"} className="text-decoration-none text-secondary">
              Forgot Password?
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Login;
