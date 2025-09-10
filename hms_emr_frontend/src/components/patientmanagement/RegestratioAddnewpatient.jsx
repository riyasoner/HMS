import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { useLocation } from "react-router-dom";

const RegestratioAddnewpatient = () => {
  const [formData, setFormData] = useState({});
  const { post ,get ,patch} = useApi();
  const [message, setMessage] = useState({ type: "", text: "" });
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const patientId = queryParams.get("id");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (patientId) {
      fetchPatientDetails(patientId);
    }
  }, [patientId]);
  const fetchPatientDetails = async (id) => {
    try {
      const response = await get(`${endpoints.getPatientById}/${id}`);
      if (response.status) {
        setFormData(response.data);
        
      }
    } catch (error) {
      console.error("Error fetching patient details:", error);
    }
  };

  const handleChange = (e) => {
    const { name, type, files, value } = e.target;
  
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "file" ? files[0] : value, // Store the first selected file
    }));
    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
    }

  };
    const handleSubmit = async (e) => {
    e.preventDefault();
    const requiredFields = ["fullName", "dob", "gender", "contact", "emergencyContact" , "disease" , "email"];
    
    // Validate required fields
    let newErrors = {};
    requiredFields.forEach((field) => {
      if (!formData[field] || formData[field] === "Select") {
        newErrors[field] = `${field.replace(/([A-Z])/g, " $1")} is required`;
      }
    });

    // If there are errors, update state and prevent submission
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const formPayload = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      formPayload.append(key, value);
    });

    try {
      const response = patientId
        ? await patch(`${endpoints.updatePatient}/${patientId}`, formPayload) 
        : await post(endpoints.addPatient, formPayload); 

      if (response.status) {
        setMessage({ type: "success", text: response.message || "Patient registered successfully!" });
        setErrors({});

      } else {
        setMessage({ type: "error", text: response.message || "Failed to register patient." });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setMessage({ type: "error", text: error.message || "An error occurred while registering the patient." });
    }
  };


  const personalInfoFields = [
    { label: "Full Name", type: "text", name: "fullName" },
    { label: "Date of Birth", type: "date", name: "dob" },
    {
      label: "Gender",
      type: "select",
      name: "gender",
      options: ["Select","Male", "Female", "Other"],
    },
    { label: "Contact", type: "tel", name: "contact" },

  ];

  const personalInfo = [
    { label: "Emergency Contact", type: "text", name: "emergencyContact" },
    { label: "Adhar No.", type: "text", name: "adharNo" },
    { label: "Unique Health ID", type: "tel", name: "uniqueHealthId" },
    { label: "Disease", type: "text", name: "disease"  },
    { label: "Email", type: "email", name: "email" },

  ];

  const medicalHistoryFields = [
    { label: "Past Medical History", type: "text", name: "pastMedicalHistory" },
    { label: "Past Surgical History", type: "text", name: "pastSurgicalHistory" },
    { label: "Social History", type: "text", name: "socialHistory" },
    { label: "Medications", type: "text", name: "medications" },
    { label: "Labs", type: "text", name: "labs" },
    { label: "Imaging", type: "text", name: "imaging" },
    { label: "Allergies", type: "text", name: "allergies" },
    { label: "Previous Medical Documents", type: "file", name: "previousMedicalDocuments" },
  ];

  const insuranceBillingFields = [
    { label: "Insurance Provider", type: "text", name: "insuranceProvider" },
    { label: "ID Number", type: "text", name: "insuranceIdNumber" },
    { label: "Billing Preferences", type: "text", name: "billingPreference" },
  ];

  const pharmacyinfofields = [
    { label: "Pharmacy Name", type: "text", name: "pharmacyName" },
    { label: "Pharmacist Name", type: "text", name: "pharmacistName" },
    { label: "Current Medications", type: "text", name: "currentMedications" },
    { label: "Pharmacy Address", type: "text", name: "pharmacyAddress" },
    { label: "Pharmacy Email", type: "email", name: "pharmacyEmail" },
    { label: "Allergies", type: "text", name: "pharmacyAllergies" },
    { label: "Refill Reminder Date", type: "date", name: "refillReminderDate" },
    { label: "Phone Number", type: "number", name: "pharmacyPhoneNumber" },
    {
      label: "Prescription Details",
      type: "text",
      name: "prescriptionDetails",
    },
    { label: "Preferred Pharmacy", type: "text", name: "preferredPharmacy" },
  ];

  const labinfoFields = [
    { label: "Lab Name", type: "text", name: "labName" },
    { label: "Lab Technician Name", type: "text", name: "labTechnicianName" },
    { label: "Test Date", type: "date", name: "testDate" },
    { label: "Lab Address", type: "text", name: "labAddress" },
    { label: "Lab Email", type: "email", name: "labEmail" },
    { label: "Test RESULTS", type: "test", name: "testResults" },
    { label: "Next Lab Visit Date", type: "date", name: "nextLabVisitDate" },
    { label: "Lab Contact Number", type: "number", name: "labContactNumber" },
    { label: "test Type", type: "text", name: "testType" },
    {
      label: "Docter Notes",
      type: "text",
      name: "docterNotes",
    },
  ];
  const renderFields = (fields) => {
    return fields.map((field, index) => {
      let fieldValue = formData[field.name] || "";
  
      // Convert ISO date to YYYY-MM-DD format for date inputs
      if (field.type === "date" && fieldValue) {
        fieldValue = new Date(fieldValue).toISOString().split("T")[0];
      }
  
      return (
        <div className="col-md-3 mb-3" key={index}>
          <label className="form-label">{field.label}</label>
          {field.type === "select" ? (
            <select
              className="form-select p-3"
              name={field.name}
              onChange={handleChange}
              value={fieldValue}
            >
              {field.options.map((option, i) => (
                <option key={i} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : field.type === "file" ? (
            <>
              <input
                className="form-control p-3"
                type="file"
                name={field.name}
                onChange={handleChange} // No value binding for file inputs
              />
              {/* Show previously uploaded file name if available */}
              {formData[field.name] && typeof formData[field.name] === "string" && (
                <p className="mt-2">
                {formData[field.name].split("_").pop()}
                </p>
              )}
            </>
          ) : (
            <input
              className="form-control p-3"
              type={field.type}
              name={field.name}
              value={fieldValue}
              onChange={handleChange}
            />
          )}
          {errors[field.name] && <p className="text-danger">{errors[field.name]}</p>}

        </div>
      );
    });
  };
    return (
    <>
      <div className="add-patient-section py-4">
        <div className="container px-3">
          <div className="add-patient-main bg-white p-4 shadow rounded">
            {/* Header Section */}
            <div className="row align-items-center mb-4">
              <div className="col-md-8">
                <h2 className="fw-bold">{patientId ? "Update Patient" : "Add New Patient"}</h2>
                <p className="text-muted">
                  Home / Patient Management / Registration
                </p>
              </div>
              <div className="col-md-4 text-md-end">
                <Link to="/patientprofiles">
                  {" "}
                  <button type="button" className="btn btn-outline-dark px-3">
                    View Patient{" "}
                    <i className="fa-solid fa-arrow-right ps-1"></i>
                  </button>
                </Link>
              </div>
            </div>
            {message.text && (
              <div className={`alert ${message.type === "success" ? "alert-success" : "alert-danger"}`}>
                {message.text}
              </div>
            )}

            {/* Form Section */}
            <form onSubmit={handleSubmit}>
              <div className="form-section my-4">
                <div className="accordion" id="accordionExample">
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="headingOne">
                      <button
                        className="accordion-button"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <div className="section-title pb-2 fw-bold text-dark">
                          Personal Information
                        </div>
                      </button>
                    </h2>
                    <div
                      id="collapseOne"
                      className="accordion-collapse collapse show"
                      aria-labelledby="headingOne"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <div className="row mt-4">
                          {renderFields(personalInfoFields)}
                        </div>
                        <div className="row mt-2">
                          {renderFields(personalInfo)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item mt-4 border-top">
                    <h2 className="accordion-header" id="headingTwo">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseTwo"
                        aria-expanded="false"
                        aria-controls="collapseTwo"
                      >
                        <div className="section-title pb-2 fw-bold text-dark">
                          Medical History
                        </div>
                      </button>
                    </h2>
                    <div
                      id="collapseTwo"
                      className="accordion-collapse collapse"
                      aria-labelledby="headingTwo"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <div className="form-section my-4">
                          <div className="row mt-4">
                            {renderFields(medicalHistoryFields)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item mt-4 border-top">
                    <h2 className="accordion-header" id="headingThree">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseThree"
                        aria-expanded="false"
                        aria-controls="collapseThree"
                      >
                        <div className="section-title pb-2 fw-bold text-dark">
                          Insurance & Billing Info
                        </div>
                      </button>
                    </h2>
                    <div
                      id="collapseThree"
                      className="accordion-collapse collapse"
                      aria-labelledby="headingThree"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <div className="form-section my-4">
                          <div className="row mt-4">
                            {renderFields(insuranceBillingFields)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item mt-4 border-top">
                    <h2 className="accordion-header" id="headingfour">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapsefour"
                        aria-expanded="false"
                        aria-controls="collapsefour"
                      >
                        <div className="section-title pb-2 fw-bold text-dark">
                          Pharmacy Informations
                        </div>
                      </button>
                    </h2>
                    <div
                      id="collapsefour"
                      className="accordion-collapse collapse"
                      aria-labelledby="headingfour"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <div className="form-section my-4">
                          <div className="row mt-4">
                            {renderFields(pharmacyinfofields)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item mt-4 border-top">
                    <h2 className="accordion-header" id="headingfive">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapsefive"
                        aria-expanded="false"
                        aria-controls="collapsefive"
                      >
                        <div className="section-title pb-2 fw-bold text-dark">
                          Lab Informations
                        </div>
                      </button>
                    </h2>
                    <div
                      id="collapsefive"
                      className="accordion-collapse collapse"
                      aria-labelledby="headingfive"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <div className="form-section my-4">
                          <div className="row mt-4">
                            {renderFields(labinfoFields)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Buttons */}
              <div className="text-center mt-4">
                <button
                  type="button"
                  className="btn btn-outline-dark px-4 me-3 mt-2"
                >
                  CANCEL
                </button>
                <button type="submit" className="btn btn-dark px-5 mt-2">
                {patientId ? "Update" : "Save"}
                </button>

              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegestratioAddnewpatient;
