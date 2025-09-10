import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom"; // Fixed import
import ClinicalEmrHeader from "./adminClinicalEMrHeader";
import endpoints from "../../../api/endPoints";
import useApi from "../../../hooks/useApi";

// Define badge styles based on the status
const getBadgeStyle = (statusClass) => {
  switch (statusClass) {
    case "waiting-badge":
      return { color: "#338dc4", backgroundColor: "#daf1ff" };
    case "in-progress-badge":
      return { color: "#818454", backgroundColor: "#fbffcc" };
    case "completed-badge":
      return { color: "#4aac56", backgroundColor: "#daffde" };
    default:
      return {}; // Default or fallback with no styles
  }
};

const AdminEmergencyModule = () => {
  const location = useLocation();
  const appointmentType = location.state?.appointmentType || "Emergency";
  const { get } = useApi();

  const [totalPages, setTotalPages] = useState(1);


  const [appointmentData, setAppointmentData] = useState([]);
  const [doctorList, setDoctorList] = useState([]);
  const [filters, setFilters] = useState({
    doctorId: "",
    status: "",
   
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const fetchDoctors = async () => {
    try {
      const response = await get(endpoints.getAllDoctors);
      setDoctorList(response?.data || []);
    } catch (err) {
      console.error("Error fetching doctors:", err);
    }
  };
  const fetchAppointments = async () => {
    try {
      const { doctorId, status, date } = filters;
      const response = await get(endpoints.getTypeWiseAppointments, {
        params: {
          doctorId,
          status,
          date,
          appointmentType,
          page: currentPage,
        },
      });

      setAppointmentData(response?.data || []);
      setTotalPages(response?.totalPages || 1);
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  useEffect(() => {
    fetchAppointments();
  }, [currentPage]);


  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleDateChange = (e) => {
    setFilters({ ...filters, date: e.target.value });
  };

  const handleSearch = () => {
    setCurrentPage(1);
    fetchAppointments();
  };




  return (
    <>
      <div className="add-lab-module-sec">
        <div className="container">
          <ClinicalEmrHeader />
          <div className="lab-module-sec mt-4">
            <div className="p-4 mb-4 border-secondary bg-white rounded-3 shadow-sm">
              <div className="row mb-3">
                <div className="col-md-6">
                  <h2 className="fw-bold">{appointmentType} Module</h2>
                  <nav>
                    <small className="text-muted">Home / {appointmentType} Module</small>
                  </nav>
                </div>
              </div>

              {/* Filter Section */}
              <div className="row g-3 align-items-end mb-4">
                <div className="col-md-3">
                  {/* <label className="form-label">Select Doctor</label> */}
                  <select
                    className="form-select"
                    name="doctorId"
                    value={filters.doctorId}
                    onChange={handleFilterChange}
                  >
                    <option value="">Select Doctor</option>
                    {doctorList.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.fullName}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-3">
                  {/* <label className="form-label">Status</label> */}
                  <select
                    className="form-select"
                    name="status"
                    value={filters.status}
                    onChange={handleFilterChange}
                  >
                    <option value="">Select Status</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="upcoming">Upcoming</option>
                  </select>
                </div>
                <div className="col-md-3">
                  {/* <label className="form-label">Appointment Date</label> */}
                  <input
                    type="date"
                    className="form-control"
                    name="date"
                    value={filters.date}
                    onChange={handleDateChange}
                  />
                </div>
                <div className="col-md-3">
                  <button className="btn btn-primary w-100" onClick={handleSearch}>
                    Search
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="table-responsive mt-3">
                <table className="table table-hover table-striped text-center">
                  <thead>
                    <tr>
                      <th>Patient ID</th>
                      <th>Doctor Name</th>
                      <th>Visit Reason</th>
                      <th>Appointment Date</th>
                      <th>Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointmentData.length > 0 ? (
                      appointmentData.map((data) => (
                        <tr key={data?.id}>
                          <td>{data?.patientId || "N/A"}</td>
                          <td>{data?.doctor?.fullName || "N/A"}</td>
                          <td>{data?.purposeOfVisit || "N/A"}</td>
                          <td>{new Date(data?.appointmentDate).toLocaleDateString()}</td>
                          <td>
                            {data?.appointmentStartTime} - {data?.appointmentEndTime}
                          </td>
                          <td>
                            <span
                              className="status-badge"
                              style={{
                                ...getBadgeStyle("waiting-badge"),
                                width: 300,
                                padding: "5px 20px",
                                fontWeight: 500,
                                display: "inline-block",
                                textAlign: "center",
                                borderRadius: "5px",
                              }}
                            >
                              {data?.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6">No appointments found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <nav className="d-flex justify-content-center mt-4">
                <ul className="pagination">
                  <li className="page-item mx-2">
                    <button
                      className="page-link border-0 text-muted"
                      onClick={() => setCurrentPage(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      Prev.
                    </button>
                  </li>
                  {[...Array(totalPages)].map((_, index) => (
                    <li className="page-item mx-2" key={index + 1}>
                      <button
                        className={`page-link border-0 rounded-3 ${currentPage === index + 1 ? "text-white" : ""
                          }`}
                        onClick={() => setCurrentPage(index + 1)}
                        style={{
                          backgroundColor: currentPage === index + 1 ? "#0096d4" : "#e0e0e0",
                        }}
                      >
                        {index + 1}
                      </button>
                    </li>
                  ))}
                  <li className="page-item mx-2">
                    <button
                      className="page-link border-0 text-muted"
                      onClick={() => setCurrentPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </nav>

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminEmergencyModule;
