import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";
import { Modal, Button } from "react-bootstrap";


const InvoiceHistory = () => {
  const [invoices, setInvoices] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [pagination, setPagination] = useState({
    totalItems: 0,
    totalPages: 1,
    currentPage: 1,
    pageSize: 10,
  });

  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleViewClick = (invoice) => {
    setSelectedInvoice(invoice);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setSelectedInvoice(null);
    setShowModal(false);
  };


  const { get, del } = useApi();
  const navigate = useNavigate();

  const fetchInvoices = async (page = 1, search = searchTerm) => {
    try {
      const response = await get(
        `${endpoints.getAllInvoice}?page=${page}&size=${pagination.pageSize}&search=${search}`
      );
      setInvoices(response.data || []);
      setPagination(response.pagination );
    } catch (error) {
      toast.error(error.message || "Failed to fetch invoices");
    }
  };


  useEffect(() => {
    fetchInvoices(pagination.currentPage, searchTerm);
  }, [pagination.currentPage, searchTerm]);


  const handlePageChange = (page) => {
    if (page >= 1 && page <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: page }));
    }
  };

  const getStatusStyles = (status) => {
    switch (status.trim().toLowerCase()) {
      case "paid":
        return { backgroundColor: "#28a745", color: "#fff" };
      case "unpaid":
        return { backgroundColor: "#dc3545", color: "#fff" };
      default:
        return { backgroundColor: "#ffc107", color: "#000" }; // Unknown
    }
  };

  const deleteInvoice = async (id) => {
    try {
      const res = await del(`${endpoints.deleteInvoice}/${id}`);
      toast.success(res.message);
      setInvoices((prev) => prev.filter((inv) => inv.id !== id));
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDeleteClick = (id) => {
    confirmAlert({
      title: "Confirm Deletion",
      message: "Are you sure you want to delete this invoice?",
      buttons: [
        {
          label: "Yes",
          onClick: () => deleteInvoice(id),
        },
        {
          label: "No",
        },
      ],
    });
  };

  return (
<div className="container py-4">
  <div className="bg-white p-4 rounded-3 shadow-sm">
    {/* Header */}
    <div className="row align-items-center mb-4">
      <div className="col-12 col-md-4 mb-3 mb-md-0">
        <h3 className="fw-bold mb-1">Invoice Management</h3>
        <small className="text-muted">Home / Financial Management / Invoice Management</small>
      </div>

      <div className="col-12 col-md-8 d-flex flex-wrap justify-content-md-end align-items-center gap-3">
        <button
          className="btn btn-primary w-md-auto px-4 py-2"
          onClick={() => navigate("/addInvoice")}
        >
          Add Invoice
        </button>
        <div style={{ maxWidth: "305px", width: "100%" }}>
          <input
            type="text"
            placeholder="Search..."
            className="form-control"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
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
            <th>Invoice ID</th>
            <th>Patient Name</th>
            <th>Hospital</th>
            <th>Doctor</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Issued On</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {invoices.length === 0 ? (
            <tr>
              <td colSpan="8" className="text-muted py-4">No invoices found.</td>
            </tr>
          ) : (
            invoices.map((item) => (
              <tr key={item.id}>
                <td>{item.invoiceId}</td>
                <td>{item.patient?.fullName?.trim() || "-"}</td>
                <td>{item.hospital?.name?.trim() || "-"}</td>
                <td>{item.doctor?.fullName?.trim() || "-"}</td>
                <td>₹ {item.amount || "-"}</td>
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
                    {item.status?.trim()}
                  </span>
                </td>
                <td>{new Date(item.dateIssued).toLocaleDateString()}</td>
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
                      onClick={() => navigate(`/editInvoice/${item.id}`)}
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

  {/* Modal */}
  <Modal show={showModal} onHide={handleCloseModal} centered>
    <Modal.Header closeButton>
      <Modal.Title>Invoice Details</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      {selectedInvoice ? (
        <div className="text-start">
          <p><strong>Invoice ID:</strong> {selectedInvoice.invoiceId}</p>
          <p><strong>Patient:</strong> {selectedInvoice.patient?.fullName || "-"}</p>
          <p><strong>Hospital:</strong> {selectedInvoice.hospital?.name || "-"}</p>
          <p><strong>Doctor:</strong> {selectedInvoice.doctor?.fullName || "-"}</p>
          <p><strong>Amount:</strong> ₹ {selectedInvoice.amount}</p>
          <p><strong>Status:</strong> {selectedInvoice.status}</p>
          <p><strong>Issued On:</strong> {new Date(selectedInvoice.dateIssued).toLocaleDateString()}</p>
          <p><strong>Description:</strong> {selectedInvoice.description || "N/A"}</p>
        </div>
      ) : (
        <p>No data found.</p>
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

export default InvoiceHistory;
