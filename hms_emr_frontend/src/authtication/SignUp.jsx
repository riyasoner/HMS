import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import endpoints from "../api/endPoints";
import useApi from "../hooks/useApi";

const Signup = () => {
  const [registerData, setRegisterData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    phoneNo: "",
    country: "",
    city: "",
    state: "",
    email: "",
    password: "",
    confirmPassword: "", 
    userType: "",
    profileImage: "",
    hospitalId: ""
  });
  
  const [hospitals, setHospitals] = useState([]);
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();
  const { post, get } = useApi();

  useEffect(() => {
    if (registerData.userType === "admin") {
      fetchHospitals();
    }
  }, [registerData.userType]);

  const fetchHospitals = async () => {
    try {
      const response = await get(endpoints.getAllHospitals);
      if (response.status) {
        setHospitals(response.data);
      }
    } catch (error) {
      console.error("Error fetching hospitals:", error);
    }
  };

  const handleChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      setMessage({ type: "error", text: "Passwords do not match." });
      return;
    }

    const { confirmPassword, ...requestData } = registerData;
    
    try {
      const response = await post(endpoints.registration, requestData);
      if (response.status) {
        setMessage({ type: "success", text: response.message });
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setMessage({ type: "error", text: response.message || "Registration failed." });
      }
    } catch (error) {
      console.error("Registration error:", error);
      setMessage({ type: "error", text: error.message });
    }
  };

  return (
<div className="" style={{height:"100vh"}}>
  <div className="signup-card shadow p-4 p-md-5 bg-white rounded-4 w-100" style={{ maxWidth: "720px", maxHeight: "100vh" }}>
    
    <h1 className="text-center fw-bold mb-3" style={{ color: "#241C1C", fontSize: "2.5rem" }}>HMS</h1>

    {message && (
      <div className={`alert alert-${message.type} text-center fw-medium`}>{message.text}</div>
    )}

    <form onSubmit={handleRegister}>
      <h5 className="text-center mb-4 text-muted">Create Your Account</h5>

      <div className="row">
        {[
          { name: "firstName", placeholder: "First Name" },
          { name: "lastName", placeholder: "Last Name" },
          { name: "phoneNo", placeholder: "Phone Number" },
          { name: "country", placeholder: "Country" },
          { name: "city", placeholder: "City" },
          { name: "state", placeholder: "State" },
          { name: "email", placeholder: "Email", type: "email" },
          { name: "password", placeholder: "Password", type: "password" },
          { name: "confirmPassword", placeholder: "Confirm Password", type: "password" },
        ].map((field, i) => (
          <div className="col-md-6 mb-3" key={i}>
            <input
              type={field.type || "text"}
              name={field.name}
              className="form-control form-control-lg rounded-pill"
              placeholder={field.placeholder}
              value={registerData[field.name]}
              onChange={handleChange}
              required
            />
          </div>
        ))}

        <div className="col-md-6 mb-3">
          <select
            name="gender"
            className="form-select form-select-lg rounded-pill"
            value={registerData.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        {registerData.userType === "admin" && (
          <div className="col-md-6 mb-3">
            <select
              name="hospitalId"
              className="form-select form-select-lg rounded-pill"
              value={registerData.hospitalId}
              onChange={handleChange}
              required
            >
              <option value="">Select Hospital</option>
              {hospitals.map((hospital) => (
                <option key={hospital.id} value={hospital.id}>
                  {hospital.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="d-grid gap-2 mt-4">
        <button type="submit" className="btn btn-dark btn-lg rounded-pill">
          Sign Up
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary btn-lg rounded-pill"
          onClick={() => navigate("/login")}
        >
          Already have an account? Login
        </button>
      </div>
    </form>
  </div>
</div>


  );
};

export default Signup;
