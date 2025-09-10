import { Link } from "react-router-dom";
import { IoSearchOutline } from "react-icons/io5";
import { useState } from "react";

const Hospital = () => {
  const hospitalData = [
    {
      id: 1,
      hospitalName: "CityCare Hospital",
      location: "New York, NY",
      specialties: ["Cardiology", "Neurology", "Pediatrics"],
      totalDoctors: 45,
    },
    {
      id: 2,
      hospitalName: "Green Valley Clinic",
      location: "New York, NY",
      specialties: ["Dermatology", "Orthopedics", "ENT"],
      totalDoctors: 30,
    },
    {
      id: 3,
      hospitalName: "Hope Medical Center",
      location: "New York, NY",
      specialties: ["General Medicine", "Surgery"],
      totalDoctors: 16,
    },
    {
      id: 4,
      hospitalName: "CityCare Hospital",
      location: "New York, NY",
      specialties: ["Cardiology", "Neurology", "Pediatrics"],
      totalDoctors: 45,
    },
    {
      id: 5,
      hospitalName: "Green Valley Clinic",
      location: "New York, NY",
      specialties: ["Dermatology", "Orthopedics", "ENT"],
      totalDoctors: 30,
    },
    {
      id: 6,
      hospitalName: "Hope Medical Center",
      location: "New York, NY",
      specialties: ["General Medicine", "Surgery"],
      totalDoctors: 16,
    },
    {
      id: 7,
      hospitalName: "CityCare Hospital",
      location: "New York, NY",
      specialties: ["Cardiology", "Neurology", "Pediatrics"],
      totalDoctors: 45,
    },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = hospitalData.slice(indexOfFirstItem, indexOfLastItem);

  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(hospitalData.length / itemsPerPage); i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="container p-4">
      {/* Page Header */}
      <div className="bg-white  rounded-3  p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="fw-bold">Select a Hospital</h2>
          <div className="d-flex align-items-center">
            <input
              type="text"
              className="form-control me-2"
              placeholder="Search..."
            />
            <IoSearchOutline size={20} />
          </div>
        </div>

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-hover text-center">
            <thead className="table-light">
              <tr>
                <th>Hospital Name</th>
                <th>Location</th>
                <th>Specialties Available</th>
                <th>Total Doctors</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((hospital) => (
                <tr key={hospital.id}>
                  <td>{hospital.hospitalName}</td>
                  <td>{hospital.location}</td>
                  <td>{hospital.specialties.join(", ")}</td>
                  <td>{hospital.totalDoctors}</td>
                  <td>
                    <Link
                      to={`/docterdetailpage`}
                      className="btn btn-outline-primary btn-sm me-2"
                    >
                      View Doctors
                    </Link>
                    <button className="btn btn-outline-secondary btn-sm">
                      ✏️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <nav aria-label="Page navigation" className="mt-4">
          <ul className="pagination justify-content-center flex-wrap">
            <li className="page-item mb-4">
              <button
                className="page-link text-secondary"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                style={{ border: "none" }}
              >
                Prev.
              </button>
            </li>
            {pageNumbers.map((num) => (
              <li className="page-item mx-2" key={num}>
                <button
                  className={`page-link rounded text-dark fw-semibold ${
                    currentPage === num ? "text-white" : ""
                  }`}
                  onClick={() => handlePageChange(num)}
                  style={{
                    backgroundColor:
                      currentPage === num ? "#0096d4" : "rgb(212, 212, 212)",
                  }}
                >
                  {num}
                </button>
              </li>
            ))}
            <li className="page-item">
              <button
                className="page-link text-secondary"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === pageNumbers.length}
                style={{ border: "none" }}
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

export default Hospital;
