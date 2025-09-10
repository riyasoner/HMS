import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import ClinicalEmrHeader from "./ClinicalEmrHeader";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endPoints";

const getBadgeStyle = (statusClass) => {
  switch (statusClass) {
    case "waiting-badge":
      return { color: "#dd7173", backgroundColor: "#ffe5e6" };
    case "in-progress-badge":
      return { color: "#818454", backgroundColor: "#fbffcc" };
    case "completed-badge":
      return { color: "#4aac56", backgroundColor: "#daffde" };
    default:
      return {};
  }
};

const MedicationRequestModule = () => {
  const { get } = useApi();
  const [currentPage, setCurrentPage] = useState(1);
  const [prescription, setPrescription] = useState([]);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchPrescription();
  }, []);

  const fetchPrescription = async () => {
    try {
      const res = await get(`${endpoints.getAllPrescription}`);
      setPrescription(res?.data || []);
    } catch (error) {
      console.log("Error fetching Prescription", error);
    }
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = prescription.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(prescription.length / itemsPerPage);

  return (
    <div className="medi-req-module">
      <div className="container">
        <ClinicalEmrHeader />
        <div className="add-medi-req-module-sec mt-4">
          <div className="p-4 border-secondary bg-white rounded-3 shadow">
            <div className="row">
              <div className="col-md-6">
                <h2 className="fw-bold">Medication Request Module</h2>
                <nav>
                  <small className="text-muted">Home / Medication Request Module</small>
                </nav>
              </div>
            </div>

            <div className="table-responsive mt-4">
              <table className="table table-hover table-striped text-center">
                <thead>
                  <tr>
                    <th>Patient ID</th>
                    <th>Patient Name</th>
                    <th>Medication</th>
                    <th>Prescription Date</th>
                    <th>Status</th>
                    {/* <th>Action</th> */}
                  </tr>
                </thead>
                <tbody>
                  {currentItems.length > 0 ? (
                    currentItems.map((data) => (
                      <tr key={data.id}>
                        <td>{data.patient?.id || "N/A"}</td>
                        <td>{data.patient?.fullName?.trim() || "N/A"}</td>
                        <td>{data.medication || "N/A"}</td>
                        <td>{new Date(data.prescriptionDate).toLocaleDateString()}</td>
                        <td>
                          <button
                            className="status-badge"
                            style={{
                              ...getBadgeStyle(
                                data.status?.toLowerCase() === "completed"
                                  ? "completed-badge"
                                  : data.status?.toLowerCase() === "pending"
                                  ? "in-progress-badge"
                                  : "waiting-badge"
                              ),
                              width: 300,
                              padding: "5px 20px",
                              fontWeight: 500,
                              display: "inline-block",
                              textAlign: "center",
                            }}
                          >
                            {data.status}
                          </button>
                        </td>
                        <td>
                          {/* <Link to={`/medicatonrequesttest/${data.id}`}>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-primary"
                              style={{ width: 120 }}
                            >
                              View
                            </button>
                          </Link> */}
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
            <nav className="d-flex justify-content-center mt-4">
              <ul className="pagination">
                <li
                  className={`page-item mx-2 ${currentPage === 1 ? "disabled" : ""}`}
                  onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
                >
                  <button className="page-link border-0 text-muted">Prev</button>
                </li>
                {[...Array(totalPages).keys()].map((num) => (
                  <li
                    className={`page-item mx-2 ${currentPage === num + 1 ? "active" : ""}`}
                    key={num + 1}
                    onClick={() => setCurrentPage(num + 1)}
                  >
                    <button
                      className="page-link border-0 rounded-3"
                      style={{
                        backgroundColor:
                          currentPage === num + 1 ? "#0096d4" : "#e0e0e0",
                        color: currentPage === num + 1 ? "#fff" : "#000",
                      }}
                    >
                      {num + 1}
                    </button>
                  </li>
                ))}
                <li
                  className={`page-item mx-2 ${currentPage === totalPages ? "disabled" : ""}`}
                  onClick={() => currentPage < totalPages && setCurrentPage(currentPage + 1)}
                >
                  <button className="page-link border-0 text-muted">Next</button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
    
  );
};

export default MedicationRequestModule;
