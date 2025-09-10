import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import endpoints from "../../api/endPoints";
import useApi from "../../hooks/useApi";
import { toast } from "react-toastify";

const PatientCommunication = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [items, setItems] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);

  const { get, post } = useApi();
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotification(currentPage, itemsPerPage);
  }, [currentPage]);

  const fetchNotification = async (page = 1, size = 5) => {
    try {
      const response = await get(`${endpoints.getAllNotification}?page=${page}&size=${size}`);
      setItems(response.data || []);
      setTotalRecords(response.pagination?.totalRecords || 0); // 👈 Make sure backend returns this
    } catch (error) {
      console.log("Error fetching Notification", error);
    }
  };

  const handlePageChange = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= Math.ceil(totalRecords / itemsPerPage)) {
      setCurrentPage(pageNumber);
    }
  };

  const handleResend = async (id) => {
    try {
     
      const response = await post(`${endpoints.resendNotification}/${id}`,{});
      console.log(response.data)
      toast.success(response.message || "Notification resent successfully");
      fetchNotification(currentPage, itemsPerPage);
    } catch (error) {
      toast.error(error.message || "Failed to resend notification");
    }
  };

  const totalPages = Math.ceil(totalRecords / itemsPerPage);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <div className="patient-manage d-flex flex-wrap justify-content-between align-items-center">
          <div className="renual-top mt-5 d-flex flex-column">
            <h3 className="fw-bold">Patient Communication Manager</h3>
            <p>Home / Communication & Telemedicine / Patient Communication Manager</p>
          </div>
          <div className="col-12 col-md-4 mt-3 mt-md-0 d-flex justify-content-md-end">
            <button className="btn btn-primary" onClick={() => navigate("/addnotification")}>Add Notification</button>
          </div>
          {/* <div className="col-12 col-md-4 mt-3 mt-md-0 d-flex justify-content-md-end">
            <input type="text" placeholder="Search..." className="form-control" style={{ maxWidth: "305px", height: "56px", borderRadius: "5px" }} />
          </div> */}
        </div>

        <h3 className="mt-5 pb-6">Notification Manager Table</h3>
        <div className="table-responsive mt-5">
          <table className="table table-bordered text-center align-middle table-striped">
            <thead className="table-light">
              <tr>
                <th>Notification Type</th>
                <th>Recipient Name</th>
                <th>Date Sent</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan="5">No records found</td></tr>
              ) : (
                items.map((item, index) => (
                  <tr key={index}>
                    <td>{item.notificationType}</td>
                    <td>{item.recipientName}</td>
                    <td>{new Date(item.dateSent).toLocaleString()}</td>
                    <td>
                      <span className={`badge ${item.status === "sent" ? "bg-success" : "bg-secondary"}`} style={{ padding: "5px 10px", borderRadius: "4px" }}>
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex justify-content-center gap-2">
                        <button
                          className="btn my-1"
                          style={{ border: "none", backgroundColor: "transparent" }}
                          title="Edit"
                          onClick={() => navigate(`/editnotification/${item.id}`)}
                        >
                          <i className="fa-regular fa-pen-to-square" style={{ color: "#0d99ff" }} />
                        </button>
                        <button
                          className="btn my-1"
                          title="Resend"
                          style={{ width: "77px", height: "30px", border: "2px solid green", color: "#178E25", fontSize: "14px" }}
                          onClick={() => handleResend(item.id)}
                        >
                          Resend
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
        <nav aria-label="Page navigation" className="mt-4">
          <ul className="pagination justify-content-center flex-wrap">
            <li className={`page-item mb-4 ${currentPage === 1 ? "disabled" : ""}`}>
              <button className="page-link text-secondary" onClick={() => handlePageChange(currentPage - 1)} style={{ border: "none" }}>
                Prev
              </button>
            </li>
            {pageNumbers.map((num) => (
              <li className="page-item mx-2" key={num}>
                <button
                  className={`page-link rounded text-dark fw-semibold ${currentPage === num ? "text-white" : ""}`}
                  onClick={() => handlePageChange(num)}
                  style={{ backgroundColor: currentPage === num ? "#0096d4" : "rgb(212, 212, 212)" }}
                >
                  {num}
                </button>
              </li>
            ))}
            <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
              <button className="page-link text-secondary" onClick={() => handlePageChange(currentPage + 1)} style={{ border: "none" }}>
                Next
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default PatientCommunication;
