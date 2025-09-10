import { Link, useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import useApi from "../../hooks/useApi";
import endPoints from "../../api/endPoints";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ViewReferralDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state?.referral;
  const { patch } = useApi();
  const [status, setStatus] = useState(data?.status || "pending");

  if (!data) {
    return <div className="text-center">No referral data available.</div>;
  }

  const handleStatusUpdate = async (newStatus) => {
    try {
      const response = await patch(`${endPoints.updateReferralStatus}/${data.id}`, {
        status: newStatus,
      });

      if (response.status) {
        toast.success(`Referral marked as ${newStatus}`);
        setStatus(newStatus);
      } else {
        toast.error(response.message || "Failed to update status");
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="referral-detail">
      <ToastContainer />
      <div className="container py-5">
        <div className="bg-white p-4 rounded-4 shadow-lg">
          
          {/* ✅ Back Button */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold">Referral Details</h2>
            <Link to="/viewReferralPatient" className="btn btn-outline-dark">
              <i className="fa-solid fa-arrow-left me-2"></i> Back
            </Link>
          </div>

          <div className="row g-4">
            
            {/* ✅ Patient Details */}
            <div className="col-lg-4 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h4 className="card-title">Patient Information</h4>
                  <table className="table table-borderless">
                    <tbody>
                      <tr>
                        <th>Full Name:</th>
                        <td>{data?.patient?.fullName || "N/A"}</td>
                      </tr>
                      <tr>
                        <th>Patient ID:</th>
                        <td>#{data?.patientId || "N/A"}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* ✅ Referring Doctor Details */}
            <div className="col-lg-4 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h4 className="card-title">Referring Doctor</h4>
                  <table className="table table-borderless">
                    <tbody>
                      <tr>
                        <th>Name:</th>
                        <td>{data?.referringDoctor?.fullName || "N/A"}</td>
                      </tr>
                      <tr>
                        <th>Specialization:</th>
                        <td>{data?.referringDoctor?.specialization || "N/A"}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* ✅ Referred To Doctor Details */}
            <div className="col-lg-4 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h4 className="card-title">Referred To Doctor</h4>
                  <table className="table table-borderless">
                    <tbody>
                      <tr>
                        <th>Name:</th>
                        <td>{data?.referredToDoctor?.fullName || "N/A"}</td>
                      </tr>
                      <tr>
                        <th>Specialization:</th>
                        <td>{data?.referredToDoctor?.specialization || "N/A"}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* ✅ Referral Details */}
            <div className="col-lg-6 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h4 className="card-title">Referral Details</h4>
                  <table className="table table-borderless">
                    <tbody>
                      <tr>
                        <th>Referral ID:</th>
                        <td>#{data?.id}</td>
                      </tr>
                      <tr>
                        <th>Reason:</th>
                        <td>{data?.reason || "N/A"}</td>
                      </tr>
                      <tr>
                        <th>Referral Date:</th>
                        <td>
                          {data?.referralDate
                            ? new Date(data.referralDate).toLocaleDateString("en-US")
                            : "N/A"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* ✅ Status & Actions */}
            <div className="col-lg-6 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h4 className="card-title">Status & Actions</h4>
                  <table className="table table-borderless">
                    <tbody>
                      <tr>
                        <th>Status:</th>
                        <td>
                          <span
                            className={`badge ${
                              status === "pending"
                                ? "bg-warning text-dark"
                                : status === "approved"
                                ? "bg-success"
                                : "bg-danger"
                            }`}
                          >
                            {status || "N/A"}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  {/* ✅ Action Buttons */}
                  <div className="d-flex justify-content-center mt-4">
                    <button
                      className="btn btn-danger me-3"
                      onClick={() => handleStatusUpdate("rejected")}
                      disabled={status === "rejected"}
                    >
                      <i className="fa-solid fa-times me-1"></i> Reject
                    </button>

                    <button
                      className="btn btn-success mx-3"
                      onClick={() => handleStatusUpdate("approved")}
                      disabled={status === "approved"}
                    >
                      <i className="fa-solid fa-check me-1"></i> Approve
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ViewReferralDetail;
