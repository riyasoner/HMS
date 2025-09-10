import { Link } from "react-router-dom";
import { useState } from "react";
import "../../../app.css";

const HandoffTable = () => {
  // Data for the table
  const patients = [
    {
      id: 1,
      name: "Jaylon Amhoff",
      age: 58,
      condition: "Post-op Recovery",
      status: "Stable",
      priority: "Medium",
      lastUpdate: "2 hours ago",
      action: "View Results",
      actionClass: "btn-outline-primary",
      image: "https://i.ibb.co/r2HnTTPc/8b167af653c2399dd93b952a48740620.jpg",
    },
    {
      id: 2,
      name: "Allison Carder",
      age: 50,
      condition: "Chronic Heart Failure",
      status: "Critical",
      priority: "High",
      lastUpdate: "30 mins ago",
      action: "View Results",
      actionClass: "btn-outline-primary",
      image: "https://i.ibb.co/r2HnTTPc/8b167af653c2399dd93b952a48740620.jpg",
    },
    {
      id: 3,
      name: "Ruben George",
      age: 55,
      condition: "Diabetes Management",
      status: "Improving",
      priority: "Low",
      lastUpdate: "1 hour ago",
      action: "View Results",
      actionClass: "btn-outline-primary",
      image: "https://i.ibb.co/r2HnTTPc/8b167af653c2399dd93b952a48740620.jpg",
    },
    {
      id: 4,
      name: "Skylar Botosh",
      age: 61,
      condition: "Chronic Heart Failure",
      status: "Critical",
      priority: "High",
      lastUpdate: "40 mins ago",
      action: "View Results",
      actionClass: "btn-outline-primary",
      image: "https://i.ibb.co/r2HnTTPc/8b167af653c2399dd93b952a48740620.jpg",
    },
    {
      id: 5,
      name: "Philip Calzoni",
      age: 52,
      condition: "Post-op Recovery",
      status: "Improving",
      priority: "Low",
      lastUpdate: "3 hours ago",
      action: "View Results",
      actionClass: "btn-outline-primary",
      image: "https://i.ibb.co/r2HnTTPc/8b167af653c2399dd93b952a48740620.jpg",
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

  // Button styling based on status or priority
  const getButtonClass = (type) => {
    switch (type) {
      case "Stable":
        return "btn-light-green";
      case "Improving":
        return "btn-light-blue";
      case "Critical":
        return "btn-light-pink";
      case "Medium":
        return "btn-light-yellow";
      case "High":
        return "btn-light-pink";
      case "Low":
        return "btn-light-green";
      default:
        return "";
    }
  };

  return (
    <div className="add-handoff-section">
      <div className="container">
        <div className="handoff-sec">
          <div className=" bg-white rounded-3 shadow-sm p-3">
            <h2>Handoff for Inpatients</h2>
            <div className="row mt-3">
              <div className="col-md-12">
                <div className="table-responsive">
                  <table className="table border-bottom table-hover">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Condition</th>
                        <th>Status</th>
                        <th>Priority</th>
                        <th>Last Update</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentItems.map((patient) => (
                        <tr key={patient.id}>
                          <td>
                            <div className="d-flex align-items-center">
                              <img
                                src={patient.image}
                                alt="Profile"
                                className="rounded-circle me-2"
                                style={{
                                  width: "35px",
                                  height: "35px",
                                  objectFit: "cover",
                                }}
                              />
                              <p className="mb-0">{patient.name}</p>
                            </div>
                          </td>
                          <td>{patient.age}</td>
                          <td>{patient.condition}</td>
                          <td>
                            <button
                              className={`btn btn-sm ${getButtonClass(
                                patient.status
                              )}`}
                            >
                              {patient.status}
                            </button>
                          </td>
                          <td>
                            <button
                              className={`btn btn-sm ${getButtonClass(
                                patient.priority
                              )}`}
                            >
                              {patient.priority}
                            </button>
                          </td>
                          <td>{patient.lastUpdate}</td>
                          <td>
                            <Link to="#">
                              <button
                                className={`btn btn-sm ${
                                  patient?.actionClass || ""
                                }`}
                                style={{ width: 150 }}
                              >
                                {patient?.action || "No action"}
                              </button>
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <nav>
                    <ul className="pagination">
                      {pageNumbers.map((number) => (
                        <li
                          key={number}
                          className={`page-item ${
                            currentPage === number ? "active" : ""
                          }`}
                        >
                          <button
                            onClick={() => handlePageChange(number)}
                            className="page-link"
                          >
                            {number}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HandoffTable;
