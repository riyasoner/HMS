import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomLoader from "../../components/Loader/Loader";
import useUserType from "../../service/getUserType";


const TestRequests = () => {
  const navigate = useNavigate();
  const { get, patch } = useApi();
  const userType = useUserType();   
  const [tests, setTests] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");  

  const fetchTests = async (page) => {
    setLoading(true);

    try {
      let response;

      const endpoint = userType === "admin"
        ? `${endpoints.getTestsByAdmin}`
        : `${endpoints.getTestsByLab}`;

      const query = `?page=${page}&limit=${itemsPerPage}&search=${search}`;

      response = await get(`${endpoint}${query}`);

      if (response && response.status) {
        setTests(response.data);
        setTotalPages(response.pagination?.totalPages || 1);
      } else {
        console.log(response?.message || "Failed to fetch tests");
      }
    } catch (error) {
      console.error("Error fetching tests:", error);
      // toast.error("Server error while fetching tests.");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if (userType) {
      fetchTests(currentPage);
    }
  }, [currentPage, itemsPerPage, userType,search]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleStatusUpdate = async (testId, status) => {
    try {
      const response = await patch(`${endpoints.updateTest}/${testId}`, { status });

      if (response.status) {
        toast.success(`Test ${status} successfully`);
        fetchTests(currentPage);
      } else {
        toast.error(response.message || "Failed to update status");
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Server error while updating status.");
    }
  };

  const navigateToAddResult = (testId) => {
    navigate(`/addtestresult/${testId}`);
  };


  return (
    <>
      <ToastContainer />
      <div className="container p-4">
        <div className="bg-white p-4 rounded-3">
          <div className="heading">
            <div className="row head">
              <div className="col-sm-6">
                <h2 className="fw-bold">Test Requests</h2>
                <nav>
                  <small className="text-muted">Home / Laboratory / Test Requests</small>
                </nav>
              </div>
              <div className="col-sm-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by Patient, Doctor, Test Name, Status"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

            </div>
          </div>

          {loading ? (
            <div className="text-center my-4"><CustomLoader /></div>
          ) : (
            <div className="table-responsive mt-4">
              <table className="table table-hover table-striped text-center">
                <thead>
                  <tr>
                    <th>Request ID</th>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Test Name</th>
                    <th>Test Type</th>
                    <th>Request Date</th>
                    <th>Status</th>
                    <th className="text-center">Action</th>
                    <th>Add Result</th>
                    <th>Edit</th>
                  </tr>
                </thead>
                <tbody>
                  {tests.length > 0 ? (
                    tests.map((test) => (
                      <tr key={test.id}>
                        <td>{test.id}</td>
                        <td>{test.patient?.fullName || "N/A"}</td>
                        <td>{test.doctor?.fullName || "N/A"}</td>
                        <td>{test.testName}</td>
                        <td>{test.testType}</td>
                        <td>
                          {test.testDate
                            ? new Date(test.testDate).toLocaleDateString('en-US', {
                              month: '2-digit',
                              day: '2-digit',
                              year: 'numeric'
                            })
                            : "N/A"}
                        </td>
                        <td>
                          <span
                            className={`badge ${test.status.toLowerCase() === "pending"
                              ? "bg-warning"
                              : test.status.toLowerCase() === "confirmed"
                                ? "bg-success"
                                : test.status.toLowerCase() === "completed"
                                  ? "bg-info"
                                  : "bg-danger"
                              }`}
                          >
                            {test.status}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex justify-content-center gap-2"> {/* ✅ Centering buttons */}
                            <button
                              className="btn btn-outline-success btn-sm fw-semibold"
                              onClick={() => handleStatusUpdate(test.id, "Confirmed")}
                            >
                              Confirm
                            </button>

                            <button
                              className="btn btn-outline-danger btn-sm fw-semibold"
                              onClick={() => handleStatusUpdate(test.id, "Rejected")}
                            >
                              Reject
                            </button>

                            <button
                              className="btn btn-outline-info btn-sm fw-semibold"
                              onClick={() => handleStatusUpdate(test.id, "Completed")}
                            >
                              Completed
                            </button>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex justify-content-center"> {/* ✅ Centering Add Result */}
                            <button
                              className="btn btn-outline-primary btn-sm fw-semibold"
                              onClick={() => navigateToAddResult(test.id)}
                            >
                              Add Result
                            </button>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex justify-content-center"> {/* ✅ Centering Edit Button */}
                            <button
                              className="btn btn-outline-secondary btn-sm fw-semibold"
                              onClick={() => navigateToAddResult(test.id)}
                            >
                              <i className="fa-solid fa-pen-to-square me-1"></i> Edit
                            </button>
                          </div>
                        </td>

                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="text-center">
                        No test requests found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          <nav className="d-flex justify-content-center mt-4">
            <ul className="pagination">
              <li className="page-item mx-2">
                <button
                  className="page-link border-0 text-muted"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Prev
                </button>
              </li>

              {[...Array(totalPages).keys()].map((num) => (
                <li className="page-item mx-2" key={num + 1}>
                  <button
                    className={`page-link border-0 rounded-3 ${currentPage === num + 1 ? "text-white" : ""}`}
                    onClick={() => handlePageChange(num + 1)}
                    style={{
                      backgroundColor:
                        currentPage === num + 1 ? "#0096d4" : "#e0e0e0",
                    }}
                  >
                    {num + 1}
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
    </>
  );
};

export default TestRequests;
