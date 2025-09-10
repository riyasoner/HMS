import { Link, useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import useApi from "../../../hooks/useApi";
import endPoints from "../../../api/endPoints";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useUserType from "../../../service/getUserType";
const ReferralTest = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state?.referral;
  const { patch } = useApi();
  const [status, setStatus] = useState(data?.status || "pending");
  const userType = useUserType();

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
  const handleBackClick = () => {
    navigate(-1); // This will navigate back to the previous page
  };

  return (
    <div className="referr-test">
      <ToastContainer />
      <div className="container">
        <div className="referrt-test-sec">
          <div className="bg-white p-3 rounded-4 shadow">

            {/* ✅ Back Button */}
            <div className="d-flex justify-content-end">
      <button className="btn btn-outline-dark" onClick={handleBackClick}>
        Back
      </button>
    </div>

            <div className="row">

              {/* ✅ Patient Information */}
              <div className="col-md-6 col-12 my-1">
                <div className="container-box h-225">
                  <h3 className="pb-2">Patient Information</h3>
                  <div className="table-responsive">
                    <table className="table table-borderless">
                      <tbody>
                        <tr>
                          <th>Full Name:</th>
                          <td>{data?.patient?.fullName || "N/A"}</td>
                        </tr>
                        <tr>
                          <th>ID:</th>
                          <td>#{data?.patientId || "N/A"}</td>
                        </tr>
                        <tr>
                          <th>Doctor:</th>
                          <td>{data?.doctor?.fullName || "N/A"}</td>
                        </tr>
                      </tbody>
                    </table>
                    {/* <button className="btn btn-outline-dark mt-2">View Detail</button> */}
                  </div>
                </div>
              </div>

              {/* ✅ Referral Details */}
              <div className="col-md-6 col-12 my-1">
                <div className="container-box h-225">
                  <h3 className="pb-2 mb-3">Referral Details</h3>
                  <div className="table-responsive">
                    <table className="table table-borderless">
                      <tbody>
                        <tr>
                          <th>Referral Date:</th>
                          <td>
                            {new Date(data.referralDate).toLocaleDateString("en-US") || "N/A"}
                          </td>
                        </tr>
                        <tr>
                          <th>Consultant Name:</th>
                          <td>{data?.doctor?.fullName || "N/A"}</td>
                        </tr>
                        <tr>
                          <th>Specialty:</th>
                          <td>{data?.doctor?.specialization || "N/A"}</td>
                        </tr>
                        <tr>
                          <th>Reason:</th>
                          <td>{data?.reason || "N/A"}</td>
                        </tr>
                        <tr>
                          <th>Status:</th>
                          <td>
                            <span
                              className={`badge ${status === "pending"
                                  ? "bg-warning"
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
                    {/* <button className="btn btn-outline-dark mt-2">View More</button> */}
                  </div>
                </div>
              </div>
            </div>

            {/* ✅ Action Buttons */}
            <div className="d-flex justify-content-center mt-5 pt-5">
              {/* ✅ Hide buttons if user type is patient */}
              {userType !== "patient" && (
                <>
                  <button
                    className="btn btn-danger me-3"
                    onClick={() => handleStatusUpdate("rejected")}  // ✅ Reject action
                    disabled={status === "rejected"}
                  >
                    Reject Request
                  </button>

                  <button
                    className="btn btn-success mx-3"
                    onClick={() => handleStatusUpdate("approved")}  // ✅ Approve action
                    disabled={status === "approved"}
                  >
                    Approve Request
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferralTest;
