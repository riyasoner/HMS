import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css"; // Import styles
import endpoints from "../../api/endPoints";
import useApi from "../../hooks/useApi";

const PatientProfiles = () => {
  const [patients, setPatients] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const itemsPerPage = 5;
  const { get, del } = useApi(); // 'del' function for delete API
  const navigate = useNavigate();
  const fetchPatients = async (page) => {
    try {
      const response = await get(`${endpoints.getAllPatients}?page=${page}&limit=${itemsPerPage}`);
      setPatients(response.data);
      setTotalPages(response.pagination.totalPages);
    } catch (error) {
      console.error("Error fetching patients:", error);
    }
  };

  useEffect(() => {
    fetchPatients(currentPage);
  }, [currentPage]);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const deletePatient = async (id) => {
    try {
      const response = await del(`${endpoints.deletePatient}/${id}`);
      if (response.status) {
        setPatients((prevPatients) => prevPatients.filter((patient) => patient.id !== id));
      }
    } catch (error) {
      console.error("Error deleting patient:", error);
    }
  };

  const handleDeleteClick = (id) => {
    confirmAlert({
      title: "Confirm Deletion",
      message: "Are you sure you want to delete this patient?",
      buttons: [
        {
          label: "Yes",
          onClick: () => deletePatient(id),
        },
        {
          label: "No",
          onClick: () => { },
        },
      ],
    });
  };
  const handleRowClick = (patientId, event) => {
    if (
      event.target.closest(".action-btn") ||  // Exclude action buttons
      event.target.closest(".add-imaging-btn") // Exclude add imaging button
    ) {
      return;
    }

    navigate(`/doctor/patient-history/${patientId}`);
  };


  return (
    <div className="patient-profiles-section mx-4 my-4">
      {/* Table */}
      <div className="container shadow-sm bg-white p-4 rounded-3">
        <div className="row header-patient">
          <div className="col-sm-10 head">
            <h1>Patient Profiles</h1>
            <p className="mb-4">Home / Patient Management / Patient Profiles</p>
          </div>
          <div className="col-6 col-sm-2 text-md-end">
            <Link to="/registration">
              <button
                type="button"
                className="btn btn-outline-dark text-md-end patient-pro-btn"
                style={{ height: "35px" }}
              >
                <i className="fa-solid fa-arrow-left"></i> Back
              </button>
            </Link>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-striped table-hover borderless text-center">
            <thead>
              <tr
              >
                <th>Patient ID</th>
                <th>Patient Name</th>
                <th>Contact</th>
                <th>Disease</th>
                <th>Action</th>
                <th>Add Imaging</th>
              </tr>
            </thead>
            <tbody>
              {patients.length > 0 ? (
                patients.map((patient) => (
                  <tr
                    key={patient.id}
                    style={{ cursor: "pointer" }}
                    onClick={(e) => handleRowClick(patient.id, e)}
                  >
                    <td>{patient.id}</td>
                    <td>{patient.fullName}</td>
                    <td>{patient.contact}</td>
                    <td>{patient.disease}</td>

                    {/* ✅ Icons with stopPropagation */}
                    <td>

                      <Link
                        to={`/registration?id=${patient.id}`}
                        onClick={(e) => e.stopPropagation()}   // ✅ Prevent row navigation
                      >
                        <i
                          className="px-2 fa-regular fa-pen-to-square"
                          style={{ color: "purple", cursor: "pointer" }}
                        ></i>
                      </Link>

                      <i
                        className="fa-regular fa-trash-can text-danger"
                        style={{ cursor: "pointer" }}
                        onClick={(e) => {
                          e.stopPropagation();   // ✅ Prevent row navigation
                          handleDeleteClick(patient.id);
                        }}
                      ></i>
                    </td>

                    {/* ✅ Add Imaging button */}
                    <td>
                      <div className="d-flex justify-content-center">
                        <button
                          className="btn btn-outline-primary btn-sm fw-semibold"
                          onClick={(e) => {
                            e.stopPropagation();  // ✅ Prevent row navigation
                            navigate(`/addimaging/${patient.id}`);
                          }}
                        >
                          <i className="fa-solid fa-image me-1"></i> Add Imaging
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center text-muted">
                    No patients found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <nav className="d-flex justify-content-center mt-4">
          <ul className="pagination">
            <li className="page-item mx-2">
              <button
                className="page-link border-0 text-muted"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Prev.
              </button>
            </li>
            {[...Array(totalPages)].map((_, index) => (
              <li className="page-item mx-2" key={index + 1}>
                <button
                  className={`page-link border-0 rounded-3 ${currentPage === index + 1 ? "text-white" : ""}`}
                  onClick={() => handlePageChange(index + 1)}
                  style={{ backgroundColor: currentPage === index + 1 ? "#0096d4" : "#e0e0e0" }}
                >
                  {index + 1}
                </button>
              </li>
            ))}
            <li className="page-item mx-2">
              <button
                className="page-link border-0 text-muted"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default PatientProfiles;
