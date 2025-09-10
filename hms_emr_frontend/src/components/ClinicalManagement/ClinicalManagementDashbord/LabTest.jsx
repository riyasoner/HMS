import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endPoints";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomLoader from "../../Loader/Loader";
import useUserType from "../../../service/getUserType"
const LabTest = () => {
  const { id } = useParams();
  const { get, patch } = useApi();
  const [loading, setLoading] = useState(true);
  const [testData, setTestData] = useState(null);
  const [review, setReview] = useState("")
  const userType = useUserType();
const navigate = useNavigate();
  const fetchTestData = async () => {
    setLoading(true);
    try {
      const response = await get(`${endpoints.getTestById}/${id}`);
      if (response.status) {
        setTestData(response.data);
        setReview(response.data.action)
      } else {
        toast.error(response.message || "Failed to load test details.");
      }
    } catch (error) {
      console.error("Error fetching test details:", error);
      toast.error("Server error while fetching test details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestData();
  }, [id]);

  if (loading) {
    return <CustomLoader />;
  }

  if (!testData) {
    return <div className="text-center">No data found.</div>;
  }
  const updateTestAction = async () => {
    setLoading(true);
    try {
      const response = await patch(`${endpoints.updateTest}/${id}`, { action: "Reviewed" });
      if (response.status) {
        toast.success("Test Result Review successfully!");
      } else {
        toast.error(response.message || "Failed to Test Result Review.");
      }
    } catch (error) {
      console.error("Error fetching test details:", error);
      toast.error("Server error while fetching test details.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="add-lab-test">
      <ToastContainer />
      <div className="container">
        <div className="lab-test-sec">
          <div className="bg-white p-3 rounded-4 shadow">

            {/* Back Button */}
            <div className="d-flex justify-content-end">
            <button
                className="btn btn-outline-dark"
                onClick={() => navigate(-1)}  // ✅ Go back to the previous page
            >
                Back
            </button>
        </div>

            {/* Patient and Lab Test Information */}
            <div className="row mt-2">

              {/* Patient Information */}
              <div className="col-md-6 h-225 my-1">
                <div className="container-box">
                  <h3 className="pb-2">Patient Information</h3>
                  <div className="table-responsive">
                    <table className="table table-borderless">
                      <tbody>
                        <tr>
                          <th>Full Name:</th>
                          <td>{testData.patient?.fullName || "N/A"}</td>
                        </tr>
                        <tr>
                          <th>ID:</th>
                          <td>{testData.patient?.id || "N/A"}</td>
                        </tr>
                        <tr>
                          <th>Doctor:</th>
                          <td>{testData.doctor?.fullName || "N/A"}</td>
                        </tr>
                      </tbody>
                    </table>
                    {/* <button className="btn btn-outline-dark mt-5">
                      View Detail
                    </button> */}
                  </div>
                </div>
              </div>

              {/* Lab Test Details */}
              <div className="col-md-6 my-1">
                <div className="container-box h-225">
                  <h3 className="pb-2 mb-3">Lab Test Details</h3>
                  <div className="table-responsive">
                    <table className="table table-borderless">
                      <tbody>
                        <tr>
                          <th>Test Name:</th>
                          <td>{testData.testName || "N/A"}</td>
                        </tr>
                        <tr>
                          <th>Date Ordered:</th>
                          <td>
                            {testData.testDate
                              ? new Date(testData.testDate).toLocaleDateString("en-GB")
                              : "N/A"}
                          </td>
                        </tr>
                        <tr>
                          <th>Date Resulted:</th>
                          <td>
                            {testData.resultDate
                              ? new Date(testData.resultDate).toLocaleDateString("en-GB")
                              : "Pending"}
                          </td>
                        </tr>
                        <tr>
                          <th>Status:</th>
                          <td>
                            {testData.resultDate ? "Resulted" : "Pending"}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    {/* <button className="btn btn-outline-dark mt-2">
                      View More
                    </button> */}
                  </div>
                </div>
              </div>
            </div>

            {/* Results Table */}
            <h4 className="col-12 mt-4 pb-2">Results Table</h4>
            <div className="table-responsive">
              <table className="table table-borderless table-hover test-muted">
                <thead className="table-bordered">
                  <tr className="test-muted border">
                    <th className="test-muted">Parameter</th>
                    <th className="test-muted">Value</th>
                    <th className="test-muted">Reference Range</th>
                    <th className="test-muted">Flag</th>
                  </tr>
                </thead>
                <tbody>
                  {testData.parameters?.length > 0 ? (
                    testData.parameters.map((param, index) => (
                      <tr key={index}>
                        <td>{param.parameter || "N/A"}</td>
                        <td>{param.value || "N/A"}</td>
                        <td>{param.referenceRange || "N/A"}</td>
                        <td>
                          <span className={`text-${param.flag === "Normal" ? "success" : "danger"}`}>
                            {param.flag || "N/A"}
                          </span>
                        </td>
                      </tr>
                    ))

                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">
                        No parameters available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Mark as Reviewed Button */}
            <div className="d-flex justify-content-center mt-4 py-5">
              {["admin", "doctor"].includes(userType) && (  // Check if userType is admin or doctor
                <button
                  className="btn btn-dark"
                  onClick={updateTestAction}
                  disabled={review === "Reviewed"}
                >
                  {review === "view" ? "Mark as Reviewed" : "Reviewed"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabTest;
