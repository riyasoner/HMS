import React, { useState } from "react";
import { Link } from "react-router-dom";

const AllPatientDetail = () => {
  const patients = [
    {
      id: "#Z0462",
      name: "Matt Dickerson",
      contact: "9856724581",
      disease: "Infection",
    },
    {
      id: "#I8933",
      name: "Wiktoria",
      contact: "9856724581",
      disease: "Liver Issue",
    },
    {
      id: "#45169",
      name: "Trivie Byrd",
      contact: "9856724581",
      disease: "Liver Issue",
    },
    {
      id: "#34304",
      name: "Brad Mason",
      contact: "9856724581",
      disease: "Migrane",
    },
    {
      id: "#17188",
      name: "Sanderson",
      contact: "9856724581",
      disease: "Infection",
    },
    {
      id: "#73003",
      name: "Jun Redfern",
      contact: "9856724581",
      disease: "Liver Issue",
    },
    {
      id: "#58825",
      name: "Miriam Kidd",
      contact: "9856724581",
      disease: "Migrane",
    },
    {
      id: "#44122",
      name: "Dominic",
      contact: "9856724581",
      disease: "Infection",
    },
    {
      id: "#89094",
      name: "Shanice",
      contact: "9856724581",
      disease: "Liver Issue",
    },
    {
      id: "#85252",
      name: "Poppy-Rose",
      contact: "9856724581",
      disease: "Infection",
    },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = patients.slice(indexOfFirstItem, indexOfLastItem);

  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(patients.length / itemsPerPage); i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="patient-profiles-section mx-4 my-4">
      {/* Table */}
      <div className="container shadow-sm bg-white p-4 rounded-3">
        <div className="row header-patient d-flex  justify-content-between">
          <div className="col-sm-10  head">
            <h1 className="">Patient Profiles</h1>
            <p className="mb-4">Home / Patient Management / Patient Profiles</p>
          </div>
          <div className="col-6 col-sm-2">
            {" "}
            <Link to="/personalinfomation">
              {" "}
              <button
                type="button"
                class="btn btn-outline-dark patient-pro-btn"
                style={{ height: "35px" }}
              >
                <i class="fa-solid fa-arrow-left"></i> Back
              </button>
            </Link>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-striped table-hover borderless text-center">
            <thead className="">
              <tr>
                <th>Patient ID</th>
                <th>Patient Name</th>
                <th>Contact</th>
                <th>Disease</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((patient) => (
                <tr key={patient.id}>
                  <td>{patient.id}</td>
                  <td>{patient.name}</td>
                  <td>{patient.contact}</td>
                  <td>{patient.disease}</td>
                  <td>
                    <i
                      class="fa-regular fa-eye text-primary"
                      style={{ cursor: "pointer" }}
                    ></i>
                    <i
                      class="px-2 fa-regular fa-pen-to-square"
                      style={{ color: "purple", cursor: "pointer" }}
                    ></i>
                    <i
                      class="fa-regular fa-trash-can text-danger"
                      style={{ cursor: "pointer" }}
                    ></i>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
                  className={`page-link border-0 rounded-3 ${
                    currentPage === num ? "text-white" : ""
                  }`}
                  onClick={() => handlePageChange(num)}
                  style={{
                    backgroundColor:
                      currentPage === num ? "#0096d4" : "#e0e0e0",
                  }}
                >
                  {num}
                </button>
              </li>
            ))}
            <li className="page-item mx-2">
              <button
                className="page-link border-0 text-muted"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === pageNumbers.length}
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

export default AllPatientDetail;
