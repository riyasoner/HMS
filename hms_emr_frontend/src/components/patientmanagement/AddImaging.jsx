import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";  
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddImaging = () => {
  const navigate = useNavigate();
  const { post } = useApi();
  const { patientId } = useParams(); 

  const [formData, setFormData] = useState({
    patientId: patientId || "",      
    imagingType: "",
    bodyPart: "",
    imagingDate: "",
    hospital: "",
    location: "",
    findings: "",
    diagnosis: "",
    imagingFile: null,
    reportFile: null,
  });

  useEffect(() => {
    if (patientId) {
      setFormData((prev) => ({ ...prev, patientId }));
    }
  }, [patientId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      formDataToSend.append(key, value);
    });

    try {
      const response = await post(endpoints.addImaging, formDataToSend);

      if (response.status) {
        toast.success(response.message||"Imaging record added successfully!");
        setTimeout(() => navigate("/patientprofiles"), 1500);
      } else {
        toast.error(response.message || "Failed to add imaging record.");
      }
    } catch (error) {
      console.error("Error adding imaging:", error);
      toast.error("Server error while adding imaging record.");
    }
  };

  return (
    <div className="container py-5">
      <ToastContainer />
      <div className="bg-white p-5 rounded-3 shadow">
      <div className="d-flex justify-content-between align-items-center mb-4">
    <h2 className="fw-bold mb-0">Add  Imaging Record</h2>
    <button
      className="btn btn-outline-secondary"
      onClick={() => navigate(-1)}  // Go back to previous page
    >
      <i className="fa-solid fa-arrow-left me-2"></i> Back
    </button>
  </div>

        <form onSubmit={handleSubmit} encType="multipart/form-data">

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Patient ID</label>
              <input
                type="text"
                className="form-control"
                name="patientId"
                value={formData.patientId}
                readOnly       // Prevent manual editing
                required
              />
            </div>
          </div>

          {/* ✅ Imaging Details */}
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">Imaging Type</label>
              <select
                className="form-control"
                name="imagingType"
                value={formData.imagingType}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="X-ray">X-ray</option>
                <option value="MRI">MRI</option>
                <option value="CT Scan">CT Scan</option>
                <option value="Ultrasound">Ultrasound</option>
              </select>
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Body Part</label>
              <input
                type="text"
                className="form-control"
                name="bodyPart"
                value={formData.bodyPart}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Imaging Date</label>
              <input
                type="date"
                className="form-control"
                name="imagingDate"
                value={formData.imagingDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Hospital</label>
              <input
                type="text"
                className="form-control"
                name="hospital"
                value={formData.hospital}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Location</label>
              <input
                type="text"
                className="form-control"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* ✅ Findings & Diagnosis */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Findings</label>
              <textarea
                className="form-control"
                name="findings"
                value={formData.findings}
                onChange={handleChange}
                rows="3"
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Diagnosis</label>
              <textarea
                className="form-control"
                name="diagnosis"
                value={formData.diagnosis}
                onChange={handleChange}
                rows="3"
                required
              />
            </div>
          </div>

          {/* ✅ File Upload */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Imaging File</label>
              <input
                type="file"
                className="form-control"
                name="imagingFile"
                onChange={handleFileChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Report File</label>
              <input
                type="file"
                className="form-control"
                name="reportFile"
                onChange={handleFileChange}
                required
              />
            </div>
          </div>

          <div className="text-center mt-4">
            <button type="submit" className="btn btn-primary px-5">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddImaging;
