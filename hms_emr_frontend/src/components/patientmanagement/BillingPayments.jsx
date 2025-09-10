import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import endpoints from "../../api/endPoints";
import useApi from "../../hooks/useApi";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";

const BillingPayments = () => {
  const navigate = useNavigate();
  const { get, del } = useApi();
  const [patient, setPatient] = useState([]);
  const userType = localStorage.getItem("userType")
  const [bill, setBill] = useState([]);
  const [filters, setFilters] = useState({
    patientId: "",
    fromDate: "",
    paymentStatus: ""
  });

  useEffect(() => {
    fetchPatient();
    fetchBill();
  }, []);

  const fetchPatient = async () => {
    try {
      const res = await get(endpoints.getAllPatients);
      setPatient(res?.data || []);
    } catch (error) {
      console.log("Error Fetching Patient", error);
    }
  };

  const fetchBill = async () => {
    try {
      const { patientId, fromDate, paymentStatus } = filters;
      const params = new URLSearchParams();

      if (patientId) params.append("patientId", patientId);
      if (fromDate) params.append("fromDate", fromDate);
      if (paymentStatus) params.append("paymentStatus", paymentStatus);

      const res = await get(`${endpoints.getAllBills}?${params.toString()}`);
      setBill(res?.data || []);
    } catch (error) {
      console.log("Error Fetching Bill", error);
    }
  };



  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    fetchBill();
  };

  const handleDelete = async (id) => {

    try {
      const res = await del(`${endpoints.deleteBillById}/${id}`);
      toast.success(res.message || "Bill Deleted Succesfully")
      fetchBill();
    } catch (error) {
      toast.error(error.message);
    }

  };

  const handleDeleteClick = (id) => {
    confirmAlert({
      title: "Confirm Deletion",
      message: "Are you sure you want to delete this department?",
      buttons: [
        {
          label: "Yes",
          onClick: () => handleDelete(id),
        },
        {
          label: "No",
        },
      ],
    });
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <div className="row mb-4">
          <div className="col-md-6">
            <h2 className="fw-bold">Billing & Payments</h2>
            <p className="text-muted">Home / Patient Management / Billing & Payments</p>
          </div>
          <div className="col-md-6 text-end">
            {userType === "admin" && (
              <button
                className="btn btn-primary"
                onClick={() => navigate("/addbill")}
              >
                + Add Billing
              </button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="row mb-3">
          <div className="col-md-3">
            <select
              className="form-select"
              name="patientId"
              value={filters.patientId}
              onChange={handleFilterChange}
            >
              <option value="">Select Patient</option>
              {patient.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.fullName}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
            <input
              type="date"
              name="fromDate"
              value={filters.fromDate}
              className="form-control"
              onChange={handleFilterChange}
            />
          </div>
          <div className="col-md-3">
            <select
              className="form-select"
              name="paymentStatus"
              value={filters.paymentStatus}
              onChange={handleFilterChange}
            >
              <option value="">Payment Status</option>
              <option value="PAID">Paid</option>
              <option value="PENDING">Pending</option>
              <option value="FAILED">Failed</option>
            </select>
          </div>
          <div className="col-md-3">
            <button className="btn btn-dark w-100" onClick={handleSearch}>
              Search
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
                <th>Invoice #</th>
                <th>Patient</th>
                <th>Bill Date</th>
                <th>Services</th>
                <th>Tax %</th>
                <th>Discount</th>
                <th>Total (₹)</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bill.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center">
                    No Billing Records Found.
                  </td>
                </tr>
              ) : (
                bill.map((b) => (
                  <tr key={b.id}>
                    <td>{b.invoiceNumber}</td>
                    <td>{b.patient?.fullName}</td>
                    <td>{new Date(b.billDate).toLocaleDateString()}</td>
                    <td>
                      {b.services.map((s, i) => (
                        <div key={i}>
                          {s.serviceName} ({s.qty} x ₹{s.rate})
                        </div>
                      ))}
                    </td>
                    <td>{b.taxPercent}%</td>
                    <td>₹{b.discount}</td>
                    <td>₹{b.finalAmount}</td>
                    <td>
                      <span
                        className={`badge ${b.paymentStatus === "PAID"
                            ? "bg-success"
                            : b.paymentStatus === "PENDING"
                              ? "bg-warning"
                              : "bg-danger"
                          }`}
                      >
                        {b.paymentStatus}
                      </span>
                    </td>
                    <td className="text-center">
                      <div className="btn-group" role="group" aria-label="Actions">
                        <button
                          className="btn btn-sm btn-outline-primary"
                          title="View"
                          onClick={() => navigate(`/bill/${b.id}`)}
                        >
                          <FaEye />
                        </button>
                        {userType==="admin" &&( <button
                          className="btn btn-sm btn-outline-warning"
                          title="Edit"
                          onClick={() =>
                             navigate(`/editbill/${b.id}`)}
                        >
                          <FaEdit />
                        </button>)}
                       
                        <button
                          className="btn btn-sm btn-outline-danger"
                          title="Delete"
                          onClick={() => handleDeleteClick(b.id)}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BillingPayments;
