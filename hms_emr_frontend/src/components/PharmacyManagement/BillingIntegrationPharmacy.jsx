import React, { useEffect, useState } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { Modal, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { confirmAlert } from "react-confirm-alert";

const BillingIntegrationPharmacy = () => {
  const { get, patch, del } = useApi();
  const [billings, setBillings] = useState([]);
  const [patients, setPatients] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editBilling, setEditBilling] = useState(null);
  const navigate = useNavigate();

  const fetchBillingData = async (page) => {
    try {
      const searchQuery = searchTerm ? `&search=${encodeURIComponent(searchTerm)}` : "";
      const res = await get(`${endpoints.getBillingByPharmacist}?page=${page}&size=10${searchQuery}`);
      if (res.status && Array.isArray(res.data)) {
        setBillings(res.data);
        setTotalPages(res.pagination?.totalPages || 1);
      } else {
        setBillings([]);
        setTotalPages(1);
      }
    } catch (err) {
      console.error("Failed to fetch billing:", err);
      setBillings([]);
      setTotalPages(1);
    }
  };

  const fetchPatients = async () => {
    try {
      const res = await get(endpoints.getAllPatients);
      setPatients(res.data || []);
    } catch (err) {
      console.error("Failed to fetch patients:", err);
    }
  };

  const fetchPrescriptions = async () => {
    try {
      const res = await get(endpoints.getAllPrescription);
      setPrescriptions(res.data || []);
    } catch (err) {
      console.error("Failed to fetch prescriptions:", err);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchBillingData(currentPage);
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [searchTerm, currentPage]);

  useEffect(() => {
    fetchPatients();
    fetchPrescriptions();
  }, []);

  const handleEditClick = (item) => {
    setEditBilling({
      id: item.id,
      patientId: item.patient?.id || "",
      prescriptionId: item.prescription?.id || "",
      totalAmount: item.totalAmount || "",
      paymentStatus: item.paymentStatus || "",
      billingDate: item.billingDate ? item.billingDate.split("T")[0] : "",
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
      await del(`${endpoints.deleteBilling}/${id}`);
      fetchBillingData(currentPage);
      toast.success("Deleted Successfully");
    } catch (err) {
      console.error("Delete failed:", err);
      toast.error(err.message);
    }
  };

  const handleDeleteClick = (id) => {
    confirmAlert({
      title: "Confirm Deletion",
      message: "Are you sure you want to delete this billing?",
      buttons: [
        { label: "Yes", onClick: () => handleDelete(id) },
        { label: "No" },
      ],
    });
  };

  const handleModalChange = (e) => {
    const { name, value } = e.target;
    setEditBilling((prev) => ({ ...prev, [name]: value }));
  };

  const handleModalSubmit = async () => {
    try {
      await patch(`${endpoints.updateBilling}/${editBilling.id}`, editBilling);
      setShowModal(false);
      fetchBillingData(currentPage);
      toast.success("Updated Successfully");
    } catch (err) {
      console.error("Update failed:", err);
      toast.error(err.message);
    }
  };

  return (
    <div className="container mt-5">
      <div className="bg-white shadow-sm p-4 rounded-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="fw-bold mb-0">Billing Management</h3>
          <button className="btn btn-success" onClick={() => navigate("/addbilling")}>Add Billing</button>
        </div>

        <div className="row mb-3">
          <div className="col-md-4">
            <input
              type="text"
              placeholder="Search by patient or medication"
              className="form-control"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-striped table-hover text-center align-middle">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Patient Name</th>
                <th>Medication</th>
                <th>Total Amount</th>
                <th>Payment Status</th>
                <th>Billing Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {billings.length > 0 ? (
                billings.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.patient?.fullName}</td>
                    <td>{item.prescription?.medication}</td>
                    <td>₹{item.totalAmount}</td>
                    <td>{item.paymentStatus}</td>
                    <td>{new Date(item.billingDate).toLocaleDateString()}</td>
                    <td>
                      <button className="btn btn-primary btn-sm me-2" onClick={() => handleEditClick(item)}>
                        <i className="fas fa-edit me-1"></i> 
                      </button>

                      <button className="btn btn-danger btn-sm" onClick={() => handleDeleteClick(item.id)}>
                        <i className="fas fa-trash-alt me-1"></i> 
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">No billing records found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <nav>
          <ul className="pagination justify-content-center">
            <li className={`page-item ${currentPage === 1 && "disabled"}`}>
              <button className="page-link" onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}>Prev</button>
            </li>
            <li className="page-item">
              <button className="page-link bg-primary text-white">{currentPage}</button>
            </li>
            <li className={`page-item ${currentPage === totalPages && "disabled"}`}>
              <button className="page-link" onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}>Next</button>
            </li>
          </ul>
        </nav>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Billing</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {editBilling && (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Total Amount</Form.Label>
                <Form.Control type="number" name="totalAmount" value={editBilling.totalAmount} onChange={handleModalChange} />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Payment Status</Form.Label>
                <Form.Select name="paymentStatus" value={editBilling.paymentStatus} onChange={handleModalChange}>
                  <option value="">Select Status</option>
                  <option value="paid">Paid</option>
                  <option value="unpaid">Unpaid</option>
                  <option value="pending">Pending</option>
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Billing Date</Form.Label>
                <Form.Control type="date" name="billingDate" value={editBilling.billingDate} onChange={handleModalChange} />
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleModalSubmit}>Save Changes</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default BillingIntegrationPharmacy;
