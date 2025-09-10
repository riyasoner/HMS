import React from "react";

const Emr = () => {
  return (
    <>
      <div className="container mt-5 mb-4 p-5 bg-white rounded shadow">
        <div className="heading d-flex justify-content-between">
          <div className="head">
            <h2 className="fw-bold">Electronic Medical Records (EMR)</h2>
            <nav>
              <small className="text-muted">
                Home / Clinical Management / EMR
              </small>
            </nav>
          </div>
          <input
            className="form-control me-2 mt-1 border-secondary"
            type="search"
            placeholder="Search..."
            aria-label="Search"
            style={{ width: "20%", height: 50 }}
          />
        </div>
        <h6 className="mt-5 fw-bold">Patient Details:</h6>
        <ul>
          <li>
            <strong>Name:</strong> John Doe
          </li>
          <li>
            <strong>Age:</strong> 45
          </li>
          <li>
            <strong>Gender:</strong> Male
          </li>
          <li>
            <strong>Patient ID:</strong> 12345
          </li>
          <li>
            <strong>Blood Group:</strong> O+
          </li>
        </ul>
        <h6 className="fw-bold mt-3">Diagnoses:</h6>
        <ul>
          <li>
            <strong>Chronic conditions:</strong> "Hypertension"
          </li>
          <li>
            <strong>Recent Diagnosis:</strong> "Flu - January 15, 2025"
          </li>
        </ul>
        <h6 className="fw-bold mt-3">Prescriptions:</h6>
        <ul>
          <li>
            <strong>Drug Name:</strong> "Amoxicillin 500mg"
          </li>
          <li>
            <strong>Dosage:</strong> "1 tablet twice daily for 7 days"
          </li>
        </ul>
        <h6 className="fw-bold mt-3">Treatment History:</h6>
        <ul>
          <li>
            <strong>Previous Treatments:</strong>
            <ul>
              <li>"Appendectomy - May 2021"</li>
              <li>"Physical Therapy - June 2023"</li>
            </ul>
          </li>
        </ul>
        <div className="d-flex justify-content-center mt-5">
          <button className="btn btn-outline-dark fw-semibold me-3 my-1 px-4 py-1">
            ADD NOTE
          </button>
          <button className="btn btn-dark fw-semibold px-4 my-1 py-1">
            DOWNLOAD
          </button>
        </div>
      </div>
    </>
  );
};

export default Emr;
