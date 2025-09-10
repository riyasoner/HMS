import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import useUserType from "../../service/getUserType";
import endpoints from "../../api/endPoints";
import { useNavigate } from "react-router-dom";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";

const ResultsIntegration = () => {
  const navigate = useNavigate();
  const { get } = useApi();
  const userType = useUserType();

  const [tests, setTests] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);

  // Fetch tests with resultDate only
  const fetchTests = async (page) => {
    setLoading(true);
    try {
      let response;

      if (userType === "admin") {
        response = await get(
          `${endpoints.getTestsByAdmin}?page=${page}&limit=${itemsPerPage}`
        );
      } else if (userType === "lab") {
        response = await get(
          `${endpoints.getTestsByLab}?page=${page}&limit=${itemsPerPage}`
        );
      } else {
        toast.error("Unauthorized user type.");
        return;
      }

      if (response && response.status) {
        const filteredTests = response.data.filter((test) => test.resultDate);
        setTests(filteredTests);
        setTotalPages(response.pagination?.totalPages || 1);
      } else {
        toast.error(response?.message || "Failed to fetch tests");
      }
    } catch (error) {
      console.error("Error fetching tests:", error);
      toast.error("Server error while fetching tests.");
    } finally {
      setLoading(false);
    }
  };

  // Show Modal with Test Details
  const handleShowModal = (test) => {
    setSelectedTest(test);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedTest(null);
  };

  useEffect(() => {
    if (userType) {
      fetchTests(currentPage);
    }
  }, [currentPage, itemsPerPage, userType]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <div className="heading">
          <div className="row head">
            <div className="col-sm-9">
              <h2 className="fw-bold">Results Integration</h2>
              <nav>
                <small className="text-muted">Home / Lab / Results Integration</small>
              </nav>
            </div>
            {/* <div className="col-sm-3">
              <input
                type="text"
                className="form-control border-secondary"
                placeholder="Search..."
              />
            </div> */}
          </div>
        </div>

        {loading ? (
          <div className="text-center my-4">Loading...</div>
        ) : (
          <div className="table-responsive mt-4">
            <table className="table table-hover table-striped text-end">
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Patient Name</th>
                  <th>Test Type</th>
                  <th>Result Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {tests.length > 0 ? (
                  tests.map((test) => (
                    <tr key={test.id}>
                      <td>{`#${test.id}`}</td>
                      <td>{test.patient?.fullName || "N/A"}</td>
                      <td>{test.testName}</td>
                      <td>
                        {new Date(test.resultDate).toLocaleDateString("en-US", {
                          month: "2-digit",
                          day: "2-digit",
                          year: "numeric"
                        })}
                      </td>

                      <td>
                        <span
                          className={`badge ${test.status === "Completed"
                            ? "bg-success text-white"      // Green for completed
                            : test.status === "Pending"
                              ? "bg-warning text-dark"       // Yellow for pending
                              : "bg-secondary text-white"    // Grey for other statuses
                            }`}
                          style={{ padding: "6px 12px", fontSize: "14px" }}
                        >
                          {test.status}
                        </span>
                      </td>

                      <td>
                        {/* View Button */}
                        <button
                          onClick={() => handleShowModal(test)}
                          className="btn btn-sm btn-info"
                        >
                          <i className="fa-regular fa-eye me-2"></i> View
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No tests with results found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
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
            {pageNumbers.map((num) => (
              <li className="page-item mx-2" key={num}>
                <button
                  className={`page-link border-0 rounded-3 ${currentPage === num ? "text-white" : ""
                    }`}
                  onClick={() => handlePageChange(num)}
                  style={{ backgroundColor: currentPage === num ? "#0096d4" : "#e0e0e0" }}
                >
                  {num}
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

      {/* Modal for Test Details */}
      {selectedTest && (
        <Modal show={showModal} onHide={handleCloseModal} size="lg" centered>
          <Modal.Header closeButton>
            <Modal.Title>Test Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {/* ✅ Display Result Description */}
            {selectedTest.resultDescription && (
              <div className="mb-3">
                <h5 className="fw-bold">Description:</h5>
                <p>{selectedTest.resultDescription}</p>
              </div>
            )}

            {/* ✅ Display Result File (Image or Download Link) */}
            {selectedTest.resultFile && (
              <div className="mb-3 text-center">
                <h5 className="fw-bold">Result File:</h5>
                {selectedTest.resultFile.match(/\.(jpeg|jpg|png|gif)$/i) ? (
                  <img
                    src={selectedTest.resultFile}
                    alt="Result File"
                    className="img-fluid rounded"
                    style={{ maxHeight: "300px", objectFit: "contain" }}
                  />
                ) : (
                  <a
                    href={selectedTest.resultFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary mt-2"
                  >
                    View Result File
                  </a>
                )}
              </div>
            )}

            {/* ✅ Display Parameters */}
            {selectedTest.parameters ? (
              (() => {
                let parameters = [];

                try {
                  parameters = JSON.parse(selectedTest.parameters);
                } catch (error) {
                  console.error("Error parsing parameters:", error);
                }

                return Array.isArray(parameters) && parameters.length > 0 ? (
                  <div>
                    <h5 className="fw-bold">Parameters:</h5>
                    <table className="table table-striped">
                      <thead>
                        <tr>
                          <th>Parameter</th>
                          <th>Value</th>
                          <th>Reference Range</th>
                          <th>Flag</th>
                        </tr>
                      </thead>
                      <tbody>
                        {parameters.map((param, index) => (
                          <tr key={index}>
                            <td>{param.parameter}</td>
                            <td>{param.value}</td>
                            <td>{param.referenceRange}</td>
                            <td>
                              <span
                                className={`badge ${param.flag === "Normal"
                                  ? "bg-success"
                                  : param.flag === "Critical"
                                    ? "bg-danger"
                                    : "bg-warning"
                                  }`}
                              >
                                {param.flag}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p>No parameters available.</p>
                );
              })()
            ) : (
              <p>No parameters available.</p>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </div>
  );
};

export default ResultsIntegration;
