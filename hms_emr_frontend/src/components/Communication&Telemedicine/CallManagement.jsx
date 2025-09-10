import React, { useState } from "react";

const CallManagement = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const callLogs = [
    {
      id: "#1001 ",
      patient: "John Doe",
      Summary: "Billing Issue",
      date: "01/24/2025 10AM",
      statusColor: "#FFE5E6",
      statusText: "Pending",
      textColor: "#CA2C2E",
    },
    {
      id: "#1002",
      patient: "Jane Smith",
      Summary: "Appointment Rescheduling",
      date: "01/24/2025 10AM",
      statusColor: "#FFE5E6",
      statusText: "Pending",
      textColor: "#CA2C2E",
    },
    {
      id: "#1003",
      patient: "Patient Group",
      Summary: "Follow-up Consultation Info",
      date: "01/24/2025 10AM",
      statusColor: "#DAFFDE",
      statusText: "Sent",
      textColor: "#178E25",
    },
    {
      id: "#1004",
      patient: "Patient Group",
      Summary: "Follow-up Consultation Info",
      date: "01/24/2025 10AM",
      statusColor: "#DAFFDE",
      statusText: "Sent",
      textColor: "#178E25",
    },
    {
      id: "#1001 ",
      patient: "John Doe",
      Summary: "Billing Issue",
      date: "01/24/2025 10AM",
      statusColor: "#FFE5E6",
      statusText: "Pending",
      textColor: "#CA2C2E",
    },
    {
      id: "#1002",
      patient: "Jane Smith",
      Summary: "Appointment Rescheduling",
      date: "01/24/2025 10AM",
      statusColor: "#FFE5E6",
      statusText: "Pending",
      textColor: "#CA2C2E",
    },
    {
      id: "#1003",
      patient: "Patient Group",
      Summary: "Follow-up Consultation Info",
      date: "01/24/2025 10AM",
      statusColor: "#DAFFDE",
      statusText: "Sent",
      textColor: "#178E25",
    },
    {
      id: "#1004",
      patient: "Patient Group",
      Summary: "Follow-up Consultation Info",
      date: "01/24/2025 10AM",
      statusColor: "#DAFFDE",
      statusText: "Sent",
      textColor: "#178E25",
    },
  ];

  const totalPages = Math.ceil(callLogs.length / itemsPerPage);
  const currentItems = callLogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        {/* Header Section */}
        <div className="call-cent-main d-flex flex-wrap justify-content-between align-items-center">
          <div className="renual-top  d-flex flex-column">
            <h3 className="fw-bold">Call Center Management </h3>
            <p>Home / Communication & Telemedicine / Call Center Management </p>
          </div>

          {/* Search Bar */}
          <div className="col-12 col-md-6 mt-3 mt-md-0 d-flex justify-content-md-end">
            <input
              type="text"
              placeholder="Search..."
              className="form-control"
              style={{
                width: "100%", // Full width on mobile, fixed width on larger screens
                maxWidth: "305px",
                height: "56px",
                borderRadius: "5px",
              }}
            />
          </div>
        </div>

        {/* Filter Section */}
        {/* <div className="filter-phar mt-4">
        <p>Filter</p>
        <hr />
        <div className="row">
  <div className="col-lg-4 col-md-6 col-12 px-2">
    <input
      type="date"
      className="form-control"
      style={{ height: "56px", borderRadius: "5px" }}
    />
  </div>
  <div className="col-lg-4 col-md-6 col-12 px-2">
    <select
      className="form-control"
      style={{ height: "56px", borderRadius: "5px" }}
    >
      <option>Stock</option>
    </select>
  </div>
</div>

      </div> */}

        {/* Table Section */}
        <h3 className="mt-5 pb-6">Call Logs Table</h3>
        <div className="table-responsive mt-5">
          <table className="table table-bordered text-center align-middle table-striped">
            <thead className="table-light">
              <tr>
                <th>Call ID</th>
                <th>Patient Name</th>
                <th>Issue Summary</th>
                <th>Date/Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((item, index) => (
                <tr key={index}>
                  <td>{item.id}</td>
                  <td>{item.patient}</td>
                  <td>{item.Summary}</td>
                  <td>{item.date}</td>
                  <td style={{ height: "100%", padding: 0 }}>
                    <button
                      className="btn"
                      style={{
                        backgroundColor: item.statusColor,
                        color: item.textColor,
                        border: "none",
                        width: "201px",
                        marginLeft: "77px",
                        height: "24px",
                        borderRadius: "4px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {item.statusText}
                    </button>
                  </td>

                  <td>
                    <div className="d-flex justify-content-center gap-2">
                      <button
                        className="btn my-1"
                        style={{
                          border: "none",
                          backgroundColor: "transparent",
                        }}
                      >
                        <i
                          className="fa-regular fa-pen-to-square"
                          style={{ color: "#0d99ff" }}
                          data-bs-placement="top"
                          title="Edit"
                        />
                      </button>

                      <button
                        className="btn my-1"
                        data-bs-placement="top"
                        title="Resend"
                        style={{
                          width: "77px",
                          height: "24px",
                          border: "2px solid green",
                          color: "#178E25",
                          textAlign: "center",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "14px",
                        }}
                      >
                        Resend
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <nav aria-label="Page navigation" className="mt-4">
          <ul className="pagination justify-content-center flex-wrap">
            <li
              className={`page-item mb-4 ${
                currentPage === 1 ? "disabled" : ""
              }`}
            >
              <button
                className="page-link text-secondary"
                onClick={() => handlePageChange(currentPage - 1)}
                style={{ border: "none" }}
                disabled={currentPage === 1}
              >
                Prev.
              </button>
            </li>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (num) => (
                <li className="page-item mx-2" key={num}>
                  <button
                    className={`page-link rounded text-dark fw-semibold ${
                      num === currentPage ? "text-white" : ""
                    }`}
                    onClick={() => handlePageChange(num)}
                    style={{
                      backgroundColor:
                        num === currentPage ? "#0096d4" : "rgb(212, 212, 212)",
                    }}
                  >
                    {num}
                  </button>
                </li>
              )
            )}
            <li
              className={`page-item ${
                currentPage === totalPages ? "disabled" : ""
              }`}
            >
              <button
                className="page-link text-secondary"
                onClick={() => handlePageChange(currentPage + 1)}
                style={{ border: "none" }}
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

export default CallManagement;
