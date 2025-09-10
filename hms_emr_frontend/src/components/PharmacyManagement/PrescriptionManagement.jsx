import React, { useEffect, useState, useCallback, useMemo } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { Modal, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";

const PrescriptionManagement = () => {
  const { get, post } = useApi();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [prescriptions, setPrescriptions] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [billingData, setBillingData] = useState({
    patientId: "",
    prescriptionId: "",
    totalAmount: "",
    paymentStatus: "",
    billingDate: "",
  });

  const debounce = (func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };

  const fetchPrescriptions = useCallback(async (page, search) => {
    try {
      const url = `${endpoints.getAllPrescription}?page=${page}&limit=${itemsPerPage}&search=${search}`;
      const response = await get(url);
      setPrescriptions(response.data || []);
      setTotalItems(response.total || 1);
    } catch (error) {
      console.error("Error fetching prescriptions", error);
    }
  }, []);

  useEffect(() => {
    fetchPrescriptions(currentPage, searchTerm);
  }, [currentPage, searchTerm]);

  const debouncedSearch = useMemo(() => {
    return debounce((value) => {
      setCurrentPage(1);
      setSearchTerm(value);
    }, 500);
  }, []);

  const handleBillingOpen = (prescription) => {
    setBillingData({
      patientId: prescription.patient?.id || "",
      prescriptionId: prescription.id,
      totalAmount: "",
      paymentStatus: "",
      billingDate: new Date().toISOString().split("T")[0], // default today
    });
    setShowModal(true);
  };

  const handleBillingSubmit = async () => {
    try {
      const response = await post(endpoints.addBilling, billingData);
      console.log("Billing saved:", response);
      toast.success(response.message || "Billing Added Successfully")
      setShowModal(false);

    } catch (error) {
      console.error("Billing error", error);
    }
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="container py-4">
      <div className="bg-white p-4 rounded-4 shadow-sm">
        {/* Header */}
        <div className="row align-items-center">
          <div className="col-md-9 mb-3 mb-md-0">
            <h3 className="fw-bold text-dark mb-1">Prescription Management</h3>
            <small className="text-muted">Home / Pharmacy Management / Prescription Management</small>
          </div>
          <div className="col-md-3">
            <input
              type="text"
              placeholder="Search by name or medication"
              className="form-control shadow-sm rounded-pill px-3"
              style={{ height: "48px" }}
              onChange={(e) => debouncedSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div className="table-responsive mt-5">
          <table className="table table-bordered table-hover text-center align-middle table-striped">
            <thead className="table-light">
              <tr>
                <th>Prescription ID</th>
                <th>Patient Name</th>
                <th>Doctor Name</th>
                <th>Medication(s)</th>
                <th>Date Issued</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {prescriptions.length > 0 ? (
                prescriptions.map((item, index) => (
                  <tr key={index}>
                    <td className="fw-semibold text-primary">{`#P00${item.id}`}</td>
                    <td>{item.patient?.fullName || "N/A"}</td>
                    <td>{item.doctor?.fullName || "N/A"}</td>
                    <td>{item.medication}</td>
                    <td>{new Date(item.prescriptionDate).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary rounded-pill px-3"
                        onClick={() => handleBillingOpen(item)}
                      >
                        Add Billing
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">No data found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <nav className="mt-4">
          <ul className="pagination justify-content-center flex-wrap">
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => handlePageChange(currentPage - 1)}
              >
                Prev
              </button>
            </li>
            {pageNumbers.map((num) => (
              <li key={num} className="page-item">
                <button
                  className={`page-link rounded ${currentPage === num ? "bg-primary text-white" : ""
                    }`}
                  onClick={() => handlePageChange(num)}
                >
                  {num}
                </button>
              </li>
            ))}
            <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => handlePageChange(currentPage + 1)}
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Billing Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Billing</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Total Amount</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter amount"
                value={billingData.totalAmount}
                onChange={(e) =>
                  setBillingData({ ...billingData, totalAmount: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Payment Status</Form.Label>
              <Form.Select
                value={billingData.paymentStatus}
                onChange={(e) =>
                  setBillingData({ ...billingData, paymentStatus: e.target.value })
                }
              >
                <option value="">Select status</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Billing Date</Form.Label>
              <Form.Control
                type="date"
                value={billingData.billingDate}
                onChange={(e) =>
                  setBillingData({ ...billingData, billingDate: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleBillingSubmit}>
            Submit
          </Button>
        </Modal.Footer>
      </Modal>
    </div>

  );
};

export default PrescriptionManagement;
