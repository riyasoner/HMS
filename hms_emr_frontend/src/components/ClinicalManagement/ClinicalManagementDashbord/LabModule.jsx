import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ClinicalEmrHeader from "./ClinicalEmrHeader";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endPoints";
import useUserType from "../../../service/getUserType";
import { FaPen } from "react-icons/fa";  

const getBadgeStyle = (status) => {
  switch (status) {
    case "Pending":
      return { color: "#818454", backgroundColor: "#fbffcc" };
    case "Completed":
      return { color: "#4aac56", backgroundColor: "#daffde" };
    default:
      return {};
  }
};

const LabModule = () => {
  const navigate = useNavigate();
  const userType = useUserType();

  const { get } = useApi();
  const [tests, setTests] = useState([]);
  const [pagination, setPagination] = useState({
    totalRecords: 0,
    totalPages: 1,
    currentPage: 1,
    limitPerPage: 5,
  });

  const fetchTests = async (page = 1) => {
    try {
      const response = await get(`${endpoints.getAllTests}?page=${page}`);
      if (response.status) {
        setTests(response.data);
        setPagination(response.pagination);
      }
    } catch (error) {
      console.error("Error fetching tests:", error.message);
    }
  };

  useEffect(() => {
    fetchTests(pagination.currentPage);
  }, [pagination.currentPage]);

  const paginate = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: pageNumber }));
    }
  };


  const navigateToEditTest = (testId) => {
    navigate(`/labmodule/createTest`, { state: { testId } });
  };

  return (
    <div className="container py-4">
      <ClinicalEmrHeader />

      <div className="lab-module-sec mt-4">
        <div className="p-4 mb-4 bg-white rounded-3 shadow">

          {userType === 'doctor' && (
            <div className="d-flex justify-content-end">
              <button className="btn btn-primary" onClick={() => navigate("/labmodule/createTest")}>
                <i className="fa-solid fa-plus"></i> Add Test
              </button>
            </div>
          )}

          <h2 className="fw-bold">Lab Module</h2>
          <small className="text-muted">Home / Labs Module</small>

          <div className="table-responsive mt-3">
            <table className="table table-hover table-striped text-center">
              <thead>
                <tr>
                  <th>Id</th>
                  <th>{userType === 'doctor' ? "Patient ID" : "Doctor ID"}</th>
                  <th>{userType === 'doctor' ? "Patient Name" : "Doctor Name"}</th>
                  <th>Test Name</th>
                  <th>Lab Name</th>
                  <th>Test Date</th>
                  <th>Status</th>
                  <th>Action</th>
                  {userType === "doctor" ? <th>Edit</th> : ""}

                </tr>
              </thead>
              <tbody>
                {tests.length > 0 ? (
                  tests.map((data , index) => (
                    <tr key={data.id}>
                      <td>{data.id}</td>
                      <td>{userType === 'doctor' ? data.patientId : data.doctorId}</td>
                      <td>{userType === 'doctor' ? data.patient?.fullName : data.doctor?.fullName || "N/A"}</td>
                      <td>{data.testName}</td>
                      <td>{data?.lab?.labName || "Lab not available"}</td>

                      <td>{data.testDate?.split("T")[0] || "N/A"}</td>
                      <td>
                        <span
                          className="status-badge px-3 py-1 rounded-2"
                          style={{ ...getBadgeStyle(data.status), fontWeight: 500, fontSize: "0.9rem", width: 200 }}
                        >
                          {data.status}
                        </span>
                      </td>

                      <td>
                        <Link to={`/labtest/${data.id}`}>
                          <button
                            type="button"
                            className={`btn btn-sm ${data.action === "view" ? "btn-outline-primary" : "btn-outline-success"}`}
                            style={{ width: 120, fontWeight: "bold", textTransform: "capitalize" }}
                          >
                            {data.action === "view" ? "View Result" : "Reviewed"}
                          </button>
                        </Link>
                      </td>

                      {userType === "doctor" && (
                        <td>
                          <button
                            className="btn btn-outline-warning btn-sm"
                            onClick={() => navigateToEditTest(data.id)}
                            title="Edit Test"
                          >
                            <FaPen />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-3">
                      No lab tests available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {pagination.totalPages > 1 && (
            <nav className="d-flex justify-content-center mt-3">
              <ul className="pagination">
                <li className={`page-item mx-1 ${pagination.currentPage === 1 ? "disabled" : ""}`}>
                  <button className="page-link" onClick={() => paginate(pagination.currentPage - 1)}>
                    Prev
                  </button>
                </li>

                {[...Array(pagination.totalPages)].map((_, index) => (
                  <li key={index} className={`page-item mx-1 ${pagination.currentPage === index + 1 ? "active" : ""}`}>
                    <button className="page-link" onClick={() => paginate(index + 1)}>
                      {index + 1}
                    </button>
                  </li>
                ))}

                <li className={`page-item mx-1 ${pagination.currentPage === pagination.totalPages ? "disabled" : ""}`}>
                  <button className="page-link" onClick={() => paginate(pagination.currentPage + 1)}>
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </div>
      </div>
    </div>
  );
};

export default LabModule;
