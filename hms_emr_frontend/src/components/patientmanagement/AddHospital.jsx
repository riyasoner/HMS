import React, { useState } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";

const AddHospital = () => {
  const [hospitalData, setHospitalData] = useState({
    name: "",
    location: "",
    contactNumber: "",
    email: "",
    website: "",
    establishedYear: "",
    hospitalType: "",
    capacity: "",
    departmentCount: "",
    status: "",
    totalDoctor: "",
    specializations: "",
  });
  const [message, setMessage] = useState(null);
  const { post } = useApi();

  const handleChange = (e) => {
    setHospitalData({ ...hospitalData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await post(endpoints.addHospital, hospitalData);
      if (response.status) {
        setMessage({ type: "success", text: "Hospital added successfully!" });
      } else {
        setMessage({ type: "error", text: response.message || "Failed to add hospital." });
      }
    } catch (error) {
      console.error("Error adding hospital:", error);
      setMessage({ type: "error", text: "An error occurred." });
    }
  };

  return (
    <div className="container mt-4">
      <h2>Add Hospital</h2>
      {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}
      <form onSubmit={handleSubmit}>
        {Object.keys(hospitalData).map((key) => (
          <div key={key} className="mb-3">
            <label className="form-label">{key.replace(/([A-Z])/g, ' $1').trim()}</label>
            <input
              type="text"
              name={key}
              className="form-control"
              value={hospitalData[key]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
        <button type="submit" className="btn btn-primary">Add Hospital</button>
      </form>
    </div>
  );
};

export default AddHospital;
