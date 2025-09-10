import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";
import { Modal, Button } from "react-bootstrap";

const ClaimsManagement = () => {
  const [claims, setClaims] = useState([]);
  const [pagination, setPagination] = useState({
    totalItems: 0,
    totalPages: 1,
    currentPage: 1,
    pageSize: 10,
  });

  const [selectedClaim, setSelectedClaim] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const { get, del } = useApi();
  const navigate = useNavigate();

  const fetchClaims = async (page = 1) => {
    try {
      const response = await get(`${endpoints.getAllClaims}?page=${page}&size=${pagination.pageSize}`);
      setClaims(response.data || []);
      setPagination(response.pagination);
    } catch (error) {
      console.log(error.message || "Failed to fetch claims");
    }
  };

  useEffect(() => {
    fetchClaims(pagination.currentPage);
  }, [pagination.currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: page }));
    }
  };

  const getStatusStyles = (status) => {
    switch (status.toLowerCase()) {
      case "approved":
        return { backgroundColor: "#28a745", color: "#fff" };
      case "rejected":
        return { backgroundColor: "#dc3545", color: "#fff" };
      default:
        return { backgroundColor: "#ffc107", color: "#000" }; // Pending
    }
  };

  const deleteClaim = async (id) => {
    try {
      const res = await del(`${endpoints.deleteClaim}/${id}`);
      toast.success(res.message);
      setClaims((prev) => prev.filter((prop) => prop.id !== id));
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDeleteClick = (id) => {
    confirmAlert({
      title: "Confirm Deletion",
      message: "Are you sure you want to delete this claim?",
      buttons: [
        {
          label: "Yes",
          onClick: () => deleteClaim(id),
        },
        {
          label: "No",
        },
      ],
    });
  };

  const handleViewClick = (claim) => {
    setSelectedClaim(claim);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setSelectedClaim(null);
    setShowModal(false);
  };

  return (
   <div className="container py-4">
  <div className="bg-white p-4 rounded-3 shadow-sm">
    {/* Header */}
    <div className="row align-items-center mb-4">
      <div className="col-12 col-md-4 mb-3 mb-md-0">
        <h3 className="fw-bold mb-1">Claims Management</h3>
        <small className="text-muted">Home / Financial Management / Claims Management</small>
      </div>

      <div className="col-12 col-md-8 d-flex flex-wrap justify-content-md-end align-items-center gap-3">
        <button
          className="btn btn-primary w-md-auto px-4 py-2"
          onClick={() => navigate("/addClaim")}
        >
          Add Claim
        </button>
        <div style={{ maxWidth: "305px", width: "100%" }}>
          <input
            type="text"
            placeholder="Search..."
            className="form-control"
            style={{ height: "46px", borderRadius: "5px" }}
          />
        </div>
      </div>
    </div>

    {/* Table */}
    <div className="table-responsive">
      <table className="table table-bordered align-middle table-striped text-center">
        <thead className="table-light">
          <tr>
            <th>Claim ID</th>
            <th>Patient Name</th>
            <th>Insurance Provider</th>
            <th>Claim Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {claims.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-muted py-4">No claims found.</td>
            </tr>
          ) : (
            claims.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.patient?.fullName?.trim() || "-"}</td>
                <td>{item.insuranceProvider?.trim() || "-"}</td>
                <td>₹{item.claimAmount || "-"}</td>
                <td>
                  <span
                    className="badge"
                    style={{
                      ...getStatusStyles(item.status),
                      padding: "6px 12px",
                      fontSize: "14px",
                      borderRadius: "6px",
                    }}
                  >
                    {item.status}
                  </span>
                </td>
                <td>
                  <div className="d-flex justify-content-center gap-2">
                    <button
                      className="btn p-1"
                      title="View"
                      onClick={() => handleViewClick(item)}
                    >
                      <i className="fa-regular fa-eye text-primary fs-5" />
                    </button>
                    <button
                      className="btn p-1"
                      title="Edit"
                      onClick={() => navigate(`/editClaim/${item.id}`)}
                    >
                      <i className="fa-regular fa-pen-to-square text-success fs-5" />
                    </button>
                    <button
                      className="btn p-1"
                      title="Delete"
                      onClick={() => handleDeleteClick(item.id)}
                    >
                      <i className="fa-regular fa-trash-can text-danger fs-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>

    {/* Pagination */}
    <nav className="mt-4">
      <ul className="pagination justify-content-center flex-wrap">
        <li className={`page-item ${pagination.currentPage === 1 ? "disabled" : ""}`}>
          <button
            className="page-link"
            onClick={() => handlePageChange(pagination.currentPage - 1)}
          >
            Prev
          </button>
        </li>

        {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((num) => (
          <li key={num} className="page-item">
            <button
              className={`page-link ${pagination.currentPage === num ? "active" : ""}`}
              onClick={() => handlePageChange(num)}
            >
              {num}
            </button>
          </li>
        ))}

        <li className={`page-item ${pagination.currentPage === pagination.totalPages ? "disabled" : ""}`}>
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

  {/* View Claim Modal */}
  <Modal show={showModal} onHide={handleCloseModal} centered>
    <Modal.Header closeButton>
      <Modal.Title>Claim Details</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      {selectedClaim ? (
        <div className="text-start">
          <p><strong>Claim ID:</strong> {selectedClaim.id}</p>
          <p><strong>Patient Name:</strong> {selectedClaim.patient?.fullName || "-"}</p>
          <p><strong>Insurance Provider:</strong> {selectedClaim.insuranceProvider || "-"}</p>
          <p><strong>Amount:</strong> ₹{selectedClaim.claimAmount || "-"}</p>
          <p><strong>Status:</strong> {selectedClaim.status || "-"}</p>
          <p><strong>Description:</strong> {selectedClaim.description || "N/A"}</p>
        </div>
      ) : (
        <p>No data available.</p>
      )}
    </Modal.Body>
    <Modal.Footer>
      <Button variant="secondary" onClick={handleCloseModal}>
        Close
      </Button>
    </Modal.Footer>
  </Modal>
</div>

  );
};

export default ClaimsManagement;
