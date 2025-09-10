import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { FaPen } from "react-icons/fa";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endPoints";
import ClinicalEmrHeader from "./adminClinicalEMrHeader";
import useUserType from "../../../service/getUserType";

// Badge style generator based on status
const getBadgeStyle = (status) => {
  switch (status) {
    case "Pending":
      return { color: "#338dc4", backgroundColor: "#daf1ff" };
    case "Confirmed":
      return { color: "#818454", backgroundColor: "#fbffcc" };
    case "Completed":
      return { color: "#4aac56", backgroundColor: "#daffde" };
    default:
      return { color: "#000", backgroundColor: "#f0f0f0" };
  }
};

const AdminPathologyModule = () => {
  const navigate = useNavigate();
  const { get } = useApi();
  const userType = useUserType();

  const [tests, setTests] = useState([]);
  const [pagination, setPagination] = useState({
    totalRecords: 0,
    totalPages: 1,
    currentPage: 1,
    limitPerPage: 5,
  });

  const fetchTests = async (page = 1) => {
    try {
      const response = await get(`${endpoints.getTestsByType}?page=${page}&type=Pathology`);
      if (response.status) {
        setTests(response.data);
        setPagination(response.pagination);
      } else {
        console.error("Failed to fetch pathology tests.");
      }
    } catch (error) {
      console.error("Error fetching tests:", error);
    }
  };

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: pageNumber }));
    }
  };

  const navigateToEditTest = (testId) => {
    navigate(`/labmodule/createTest`, { state: { testId } });
  };

  useEffect(() => {
    fetchTests(pagination.currentPage);
  }, [pagination.currentPage]);

  return (
    <div className="add-pathology-module">
      <div className="container">
        <ClinicalEmrHeader />
        <div className="pathology-module-sec mt-4">
          <div className="p-4 mb-4 border-secondary bg-white rounded-3 shadow">
            <div className="row">
              <div className="col-md-6">
                <h2 className="fw-bold">Pathology Module</h2>
                <nav>
                  <small className="text-muted">Home / Pathology Module</small>
                </nav>
              </div>
            </div>

            <div className="table-responsive mt-4">
              <table className="table table-hover table-striped text-center">
                <thead>
                  <tr>
                    <th>Id</th>
                    <th>Patient ID</th>
                    <th>Patient Name</th>
                    <th>Doctor ID</th>
                    <th>Doctor Name</th>
                    <th>Test Name</th>
                    <th>Lab Name</th>
                    <th>Test Date</th>
                    <th>Status</th>
                    <th>Action</th>
                    {userType === "doctor" && <th>Edit</th>}
                  </tr>
                </thead>
                <tbody>
                  {tests.length > 0 ? (
                    tests.map((data) => (
                      <tr key={data.id}>
                        <td>{data.id}</td>
                        <td>{data.patientId}</td>
                        <td>{data.patient?.fullName || "N/A"}</td>
                        <td>{data.doctorId}</td>
                        <td>{data.doctor?.fullName || "N/A"}</td>
                        <td>{data.testName || "Test not available"}</td>
                        <td>{data.lab?.labName || "Lab not available"}</td>
                        <td>{data.testDate?.split("T")[0] || "Date not available"}</td>
                        <td>
                          <span
                            className="badge"
                            style={{ ...getBadgeStyle(data.status), padding: "5px 15px" }}
                          >
                            {data.status || "No status"}
                          </span>
                        </td>
                        <td>
                          <Link to={`/labtest/${data.id}`}>
                            <button
                              type="button"
                              className={`btn btn-sm ${
                                data.action === "view"
                                  ? "btn-outline-primary"
                                  : "btn-outline-success"
                              }`}
                              style={{
                                width: 120,
                                fontWeight: "bold",
                                textTransform: "capitalize",
                              }}
                            >
                              {data.action === "view" ? "View Result" : "Reviewed"}
                            </button>
                          </Link>
                        </td>
                        {userType === "doctor" && (
                          <td>
                            <button
                              className="btn btn-outline-warning btn-sm"
                              onClick={() => navigateToEditTest(data.id)}
                              title="Edit Test"
                            >
                              <FaPen />
                            </button>
                          </td>
                        )}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={userType === "doctor" ? 11 : 10}>
                        No Pathology tests found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <nav className="d-flex justify-content-center mt-4">
              <ul className="pagination">
                <li className={`page-item ${pagination.currentPage === 1 ? "disabled" : ""}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(pagination.currentPage - 1)}
                  >
                    Prev
                  </button>
                </li>

                {[...Array(pagination.totalPages).keys()].map((num) => (
                  <li
                    key={num + 1}
                    className={`page-item ${pagination.currentPage === num + 1 ? "active" : ""}`}
                  >
                    <button
                      className="page-link ms-1 me-1"
                      onClick={() => handlePageChange(num + 1)}
                    >
                      {num + 1}
                    </button>
                  </li>
                ))}

                <li
                  className={`page-item ${
                    pagination.currentPage === pagination.totalPages ? "disabled" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(pagination.currentPage + 1)}
                  >
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default AdminPathologyModule;
