import React from "react";
import { useLocation } from "react-router-dom";
import DoctorPatientHistory from "./patientHistory";
import VideoCall from "./videocall";
import History from "../../components/DoctorStaffManagement/History";
import MedicationList from "../../components/DoctorStaffManagement/PatientMedication";
import Imaging from "../../components/DoctorStaffManagement/patientImaging";

function Telemedicine() {
  const location = useLocation();
  const { appointment } = location.state || {};
  const patientId = appointment?.patientId;

  const cardStyle = {
    backgroundColor: "#fff",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
    padding: "20px",
    height: "480px", // Increased height
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  };

  const scrollStyle = {
    overflowY: "auto",
    flex: 1,
    paddingRight: "6px",
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="mb-4">
        <h3 className="fw-bold">Telemedicine Dashboard</h3>
        <p className="text-muted">Home / Communication & Telemedicine / Telemedicine Dashboard</p>
      </div>

      {/* 2x2 Grid */}
      <div className="row g-4">
        {/* Top Left: Video Call */}
        <div className="col-md-6">
          <div style={cardStyle}>
            <h6 className="fw-semibold mb-3">Prescription</h6>
            <div style={scrollStyle}>
              <MedicationList patientId={patientId} activeTab="prescription" />
            </div>
          </div>

        </div>

        {/* Top Right: Patient History - History */}
        <div className="col-md-6">
        <div style={cardStyle}>
            <h5 className="fw-semibold mb-3">Live Video Call</h5>
            <div style={scrollStyle}>
              <VideoCall appointment={appointment} />
            </div>
          </div>
        </div>
        {/* Bottom Left: Patient History - Prescription */}
        <div className="col-md-12">
        <div style={cardStyle}>
            <h6 className="fw-semibold mb-3">Patient History</h6>
            <div style={scrollStyle}>
              <History patientId={patientId} activeTab="history" />
            </div>
          </div>
        </div>

        {/* Bottom Right: Patient History - Imaging */}
        <div className="col-md-6">
          <div style={cardStyle}>
            <h6 className="fw-semibold mb-3">Imaging</h6>
            <div style={scrollStyle}>
              <Imaging patientId={patientId} activeTab="imaging" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Telemedicine;
