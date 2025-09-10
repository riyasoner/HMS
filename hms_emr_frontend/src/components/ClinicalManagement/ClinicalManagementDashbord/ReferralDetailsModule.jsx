import { Link, useNavigate } from "react-router-dom";
import ClinicalEmrHeader from "./ClinicalEmrHeader";
import { useState, useEffect } from "react";
import useApi from "../../../hooks/useApi";
import endPoints from "../../../api/endPoints";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useUserType from "../../../service/getUserType";
// ✅ Badge styles based on status
const getBadgeStyle = (status) => {
  switch (status) {
    case "pending":
      return { color: "#dd7173", backgroundColor: "#ffe5e6" };
    case "approved":
      return { color: "#818454", backgroundColor: "#fbffcc" };
    case "completed":
      return { color: "#4aac56", backgroundColor: "#daffde" };
    case "rejected":
      return { color: "#ff4d4f", backgroundColor: "#ffccc7" };
    default:
      return {};
  }
};

const ReferralDetailsModule = () => {
  const navigate = useNavigate();
  const { get } = useApi();
  const userType = useUserType();
  const [referralData, setReferralData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    limit: 5,
  });

  // ✅ Fetch referral data with pagination
  const fetchReferralData = async (page = 1) => {
    setLoading(true);
    setError(null);

    try {
      const response = await get(
        `${endPoints.getReferredPatientsByDoctor}?page=${page}&limit=${pagination.limit}`
      );

      if (response.status) {
        setReferralData(response.data || []);
        setPagination({
          currentPage: response.pagination.currentPage,
          totalPages: response.pagination.totalPages,
          totalItems: response.pagination.totalItems,
          limit: response.pagination.limit,
        });
      } else {
        toast.error(response.message || "Failed to fetch referrals.");
      }
    } catch (error) {
      console.error("Error fetching referral data:", error);
      setError("An error occurred while fetching referral data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReferralData(pagination.currentPage);
  }, [pagination.currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: page }));
    }
  };
  const handleViewReferral = (data) => {
    navigate("/referraltest", { state: { referral: data } });  // ✅ Passing data using navigate
  };

  return (
    <div className="referral-detail-module">
      <ToastContainer />
      <div className="container">
        <ClinicalEmrHeader />

        <div className="referral-detail-module-sec mt-4">
          <div className="p-4 mb-4 border-secondary bg-white rounded-3 shadow">

            {/* ✅ Header with Buttons */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h2 className="fw-bold">Referring Patients  Module</h2>
                <nav>
                  <small className="text-muted">Home / Referring Patients Module</small>
                </nav>
              </div>

              <div className="d-flex gap-2">
                {/* ✅ Show the buttons only for doctors */}
                {userType === "doctor" && (
                  <>
                    {/* ✅ Show Referred Patients */}
                    <button
                      className="btn btn-info btn-sm"
                      onClick={() => navigate("/referredPatients")}
                    >
                      <i className="fa-solid fa-users me-1"></i> Show Referred
                    </button>

                    {/* ✅ Add Referral Patient */}
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => navigate("/addReferral")}
                    >
                      <i className="fa-solid fa-user-plus me-1"></i> Add Referred
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* ✅ Loader */}
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : error ? (
              <div className="alert alert-danger text-center" role="alert">
                {error}
              </div>
            ) : (
              <>
                <div className="table-responsive">
                  <table className="table table-hover table-striped text-center">
                    <thead>
                      <tr>
                        <th>Patient Name</th>
                        <th>Referral Date</th>
                        <th>Consultant Name</th>
                        {userType === "patient" && <th>Referring Doctor</th>}
                        {userType === "patient" && <th>Referred Doctor</th>}
                        <th>Reason for Referral</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {referralData.length > 0 ? (
                        referralData.map((data) => (
                          <tr key={data?.id || "default-key"}>
                            <td>{data?.patient?.fullName || "Unknown"}</td>
                            <td>
                              {data?.referralDate
                                ? new Intl.DateTimeFormat("en-US", {
                                  year: "numeric",
                                  month: "2-digit",
                                  day: "2-digit",
                                }).format(new Date(data.referralDate))
                                : "N/A"}
                            </td>
                            <td>
                              {userType === "doctor"
                                ? data?.referringDoctor?.fullName || "Unknown"
                                : data?.referredToDoctor?.fullName || "Unknown"}
                            </td>
                            {userType === "patient" && (
                              <>
                                <td>{data?.referringDoctor?.fullName || "Unknown"}</td>
                                <td>{data?.referredToDoctor?.fullName || "Unknown"}</td>
                              </>
                            )}
                            <td>{data?.reason || "N/A"}</td>
                            <td>
                              <span
                                className="status-badge"
                                style={{
                                  ...getBadgeStyle(data.status),
                                  width: 120,
                                  padding: "5px 20px",
                                  fontWeight: 500,
                                  display: "inline-block",
                                  textAlign: "center",
                                }}
                              >
                                {data?.status || "No status"}
                              </span>
                            </td>
                            <td>
                              <button
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => handleViewReferral(data)}
                              >
                                View Referral
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={userType === "patient" ? 8 : 6} className="text-center">
                            No referrals found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* ✅ Pagination */}
                <nav className="d-flex justify-content-center mt-4">
                  <ul className="pagination">
                    <li className={`page-item ${pagination.currentPage === 1 ? "disabled" : ""}`}>
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(pagination.currentPage - 1)}
                        disabled={pagination.currentPage === 1}
                      >
                        Prev
                      </button>
                    </li>

                    {[...Array(pagination.totalPages).keys()].map((number) => (
                      <li
                        key={number + 1}
                        className={`page-item ${pagination.currentPage === number + 1 ? "active" : ""
                          }`}
                      >
                        <button
                          className="page-link"
                          onClick={() => handlePageChange(number + 1)}
                        >
                          {number + 1}
                        </button>
                      </li>
                    ))}

                    <li
                      className={`page-item ${pagination.currentPage === pagination.totalPages ? "disabled" : ""
                        }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(pagination.currentPage + 1)}
                        disabled={pagination.currentPage === pagination.totalPages}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferralDetailsModule;
