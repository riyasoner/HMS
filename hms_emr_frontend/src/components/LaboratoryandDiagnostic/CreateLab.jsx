import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";

const LabDetailsForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { post, get, patch } = useApi(); // ✅ Added `get` and `patch` for prefill and update
  const labId = location?.state?.labId || null;

  const [labDetails, setLabDetails] = useState({
    labName: "",
    labId: "",
    contact: "",
    email: "",
    password: "",
    address: "",
    labType: "",
    accreditationName: "",
    accreditationCertificate: null,
    operatingHours: "",
    staff: "",
  });

  const [loading, setLoading] = useState(false);

  // ✅ Prefill form if labId is present
  useEffect(() => {
    if (labId) {
      fetchLabDetails();
    }
  }, [labId]);

  const fetchLabDetails = async () => {
    try {
      setLoading(true);
      const response = await get(`${endpoints.getLabById}/${labId}`);
      if (response.status) {
        const lab = response.data;
         console.log(lab)
        setLabDetails({
          labName: lab.labName || "",
          labId: lab.labId || "",
          contact: lab.contact || "",
          email: lab.email || "",
          password: lab.password,  
          address: lab.address || "",
          labType: lab.labType || "",
          accreditationName: lab.accreditationName || "",
          operatingHours: lab.operatingHours || "",
          staff: lab.staff || "",
          accreditationCertificate: null,  
        });
      } else {
        toast.error("Failed to fetch lab details.");
      }
    } catch (error) {
      console.error("Error fetching lab details:", error);
      toast.error("Error loading lab details.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLabDetails({ ...labDetails, [name]: value });
  };

  const handleFileChange = (e) => {
    setLabDetails({ ...labDetails, accreditationCertificate: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Form Validation
    if (!labDetails.labName || !labDetails.labId || !labDetails.contact || !labDetails.email || !labDetails.address || !labDetails.labType) {
      toast.error("Please fill all required fields.");
      return;
    }

    const formData = new FormData();
    for (const key in labDetails) {
      formData.append(key, labDetails[key]);
    }

    try {
      let response;

      if (labId) {
        // ✅ Update existing lab
        response = await patch(`${endpoints.updateLab}/${labId}`, formData);
      } else {
        // ✅ Create new lab
        response = await post(endpoints.createLab, formData);
      }

      if (response.status) {
        toast.success(response.message || "Lab details saved successfully!");
        navigate("/viewLab"); // Redirect to the lab list page
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong!");
    }
  };

  return (
    <div className="container mt-5">
      <ToastContainer />
      <div className="card shadow-lg" style={{ height: "700px", overflowY: "auto" }}>
        
        {/* ✅ Sticky Header */}
        <div className="card-header text-white text-start sticky-top" style={{ backgroundColor: "#343a40", zIndex: "10" }}>
          <h3>{labId ? "Edit Lab Details" : "Add Lab Details"}</h3>
        </div>

        <div className="card-body">
          {loading ? (
            <div className="text-center my-4">Loading...</div>
          ) : (
            <form onSubmit={handleSubmit}>
              
              {/* Lab Name */}
              <div className="mb-3">
                <label className="form-label">Lab Name <span className="text-danger">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  name="labName"
                  value={labDetails.labName}
                  onChange={handleChange}
                  placeholder="Enter Lab Name"
                  required
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Lab ID <span className="text-danger">*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    name="labId"
                    value={labDetails.labId}
                    onChange={handleChange}
                    placeholder="Lab ID"
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Contact <span className="text-danger">*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    name="contact"
                    value={labDetails.contact}
                    onChange={handleChange}
                    placeholder="Phone or Email"
                    required
                  />
                </div>
              </div>

              {/* Email & Password */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Email <span className="text-danger">*</span></label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={labDetails.email}
                    onChange={handleChange}
                    placeholder="Enter Email"
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Password {labId ? "" : <span className="text-danger">*</span>}</label>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={labDetails.password}
                    onChange={handleChange}
                    placeholder="Enter Password"
                    required={!labId}
                  />
                </div>
              </div>

              {/* Address */}
              <div className="mb-3">
                <label className="form-label">Address <span className="text-danger">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  name="address"
                  value={labDetails.address}
                  onChange={handleChange}
                  placeholder="Lab Address"
                  required
                />
              </div>

              {/* Lab Type & Accreditation */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Lab Type <span className="text-danger">*</span></label>
                  <select
                    className="form-select"
                    name="labType"
                    value={labDetails.labType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="Pathology">Pathology</option>
                    <option value="Radiology">Radiology</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Accreditation Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="accreditationName"
                    value={labDetails.accreditationName}
                    onChange={handleChange}
                    placeholder="ISO, NABL, etc."
                  />
                </div>
              </div>

              {/* File Upload */}
              <div className="mb-3">
                <label className="form-label">Accreditation Certificate</label>
                <input
                  type="file"
                  className="form-control"
                  name="accreditationCertificate"
                  onChange={handleFileChange}
                />
              </div>
            {/* Operating Hours & Staff */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Operating Hours</label>
                <input
                  type="text"
                  className="form-control"
                  name="operatingHours"
                  value={labDetails.operatingHours}
                  onChange={handleChange}
                  placeholder="e.g., 9 AM - 5 PM"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Staff Details</label>
                <textarea
                  className="form-control"
                  name="staff"
                  value={labDetails.staff}
                  onChange={handleChange}
                  placeholder="Enter staff information"
                  rows="3"
                />
              </div>
            </div>

              <div className="text-center">
                <button type="submit" className="btn btn-warning w-50 mt-3">Save</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default LabDetailsForm;
