import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import useApi from "../../hooks/useApi";
import endPoints from "../../api/endPoints";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useUserType from "../../service/getUserType";
// ✅ Badge styles based on status
const getBadgeStyle = (status) => {
    const styles = {
        pending: { color: "#856404", backgroundColor: "#fff3cd" },         // Amber Yellow
        approved: { color: "#155724", backgroundColor: "#d4edda" },        // Light Green
        completed: { color: "#004085", backgroundColor: "#cce5ff" },       // Light Blue
        rejected: { color: "#721c24", backgroundColor: "#f8d7da" },        // Light Red
        in_progress: { color: "#0c5460", backgroundColor: "#d1ecf1" },     // Light Cyan
        on_hold: { color: "#856404", backgroundColor: "#ffeeba" },         // Pale Yellow
        cancelled: { color: "#343a40", backgroundColor: "#f1f1f1" },       // Light Grey
        default: { color: "#6c757d", backgroundColor: "#e2e3e5" }          // Neutral Grey
    };

    // ✅ Return style based on status or fallback to default
    return styles[status?.toLowerCase()] || styles.default;
};


const ViewReferralPatient = () => {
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
                `${endPoints.getAllReferrals}?page=${page}&limit=${pagination.limit}`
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
        navigate("/viewReferralDetail", { state: { referral: data } });
    };

    return (
        <div className="referral-detail-module">
            <ToastContainer />
            <div className="container">

                <div className="referral-detail-module-sec mt-4">
                    <div className="p-4 mb-4 border-secondary bg-white rounded-3 shadow">

                        {/* ✅ Header with Buttons */}
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <div>
                                <h2 className="fw-bold">Referral Patients Module</h2>
                                <nav>
                                    <small className="text-muted">Home / Referral Patients Module</small>
                                </nav>
                            </div>

                            <div className="d-flex gap-2">
                                {/* ✅ Show the "Show Referred" button only for doctors */}
                                {userType === "doctor" && (
                                    <button
                                        className="btn btn-info btn-sm"
                                        onClick={() => navigate("/referredPatients")}
                                    >
                                        <i className="fa-solid fa-users me-1"></i> Show Referred
                                    </button>
                                )}

                                {/* ✅ Show the "Add Referral Patient" button for both doctors and admins */}
                                {(userType === "doctor" || userType === "admin") && (
                                    <button
                                        className="btn btn-primary btn-sm"
                                        onClick={() => navigate("/addReferral")}
                                    >
                                        <i className="fa-solid fa-user-plus me-1"></i> Add Referral
                                    </button>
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
                                {/* ✅ Display Referral Patients */}
                                <div className="table-responsive">
                                    <table className="table table-hover table-striped text-center">
                                        <thead className="table-dark">
                                            <tr>
                                                <th>#</th>
                                                <th>Patient Name</th>
                                                <th>Referral Date</th>
                                                <th>Referring Doctor</th>
                                                <th>Referred To Doctor</th>
                                                <th>Reason for Referral</th>
                                                <th>Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {referralData.length > 0 ? (
                                                referralData.map((data, index) => (
                                                    <tr key={data?.id || `referral-${index}`}>
                                                        <td>{index + 1}</td>
                                                        <td>{data?.patient?.fullName || "Unknown"}</td>

                                                        {/* ✅ Formatted Date with Fallback */}
                                                        <td>
                                                            {data?.referralDate
                                                                ? new Intl.DateTimeFormat("en-US", {
                                                                    year: "numeric",
                                                                    month: "2-digit",
                                                                    day: "2-digit",
                                                                }).format(new Date(data.referralDate))
                                                                : "N/A"}
                                                        </td>

                                                        <td>{data?.referringDoctor?.fullName || "Unknown"}</td>
                                                        <td>{data?.referredToDoctor?.fullName || "Unknown"}</td>

                                                        <td>{data?.reason || "N/A"}</td>

                                                        <td>
                                                            <span
                                                                className="badge"
                                                                style={{
                                                                    ...getBadgeStyle(data.status),
                                                                    width: "120px",
                                                                    padding: "5px 15px",
                                                                    fontWeight: "500",
                                                                    textAlign: "center"
                                                                }}
                                                            >
                                                                {data?.status || "No status"}
                                                            </span>
                                                        </td>

                                                        {/* ✅ Action Button */}
                                                        <td>
                                                            <button
                                                                className="btn btn-sm btn-outline-primary"
                                                                onClick={() => handleViewReferral(data)}
                                                            >
                                                                <i className="fa-solid fa-eye me-1"></i> View
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="8" className="text-center text-muted py-4">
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
                                                    className="page-link ms-1 me-1"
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

export default ViewReferralPatient;
