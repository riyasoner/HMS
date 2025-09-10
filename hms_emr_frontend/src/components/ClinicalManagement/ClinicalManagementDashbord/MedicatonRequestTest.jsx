import { Link } from "react-router-dom";
const MedicatonRequestTest = () => {
  return (
    <div className="medi-req-test">
      <div className="container">
        <div className="addmedi-req-test">
          <div className=" bg-white p-3  rounded-4 shadow">
            {/* Patient Information Section */}
            <Link to="/mrmodule">
              <div className="d-flex justify-content-end ">
                <button className="btn btn-outline-dark">Back</button>
              </div>
            </Link>
            {/* Patient Information */}
            <div className="row">
              <div className="col-md-6 my-1">
                <div className="container-box h-225">
                  <h3 className="pb-2">Patient Information</h3>
                  <table className="table table-borderless mb-3 me-5">
                    <tbody>
                      <tr>
                        <th>Full Name:</th>
                        <td>Matt Dickerson</td>
                      </tr>
                      <tr>
                        <th>ID:</th>
                        <td>#20462</td>
                      </tr>
                      <tr>
                        <th>Age/Gender:</th>
                        <td>matt@gmail.com</td>
                      </tr>
                    </tbody>
                  </table>
                  <button className="btn btn-outline-dark mt-5">
                    View Detail
                  </button>
                </div>
              </div>

              {/* Pathology Test Details */}
              <div className="col-md-6 my-1">
                <div className="container-box h-225">
                  <h3 className="pb-2 mb-3">Medication Request Details</h3>
                  <table className="table table-borderless mb-3 me-5">
                    <tbody>
                      <tr>
                        <th>Medication Name:</th>
                        <td>Metformin 500mg</td>
                      </tr>
                      <tr>
                        <th>Requested By:</th>
                        <td>Dr. Sarah Thompson</td>
                      </tr>
                      <tr>
                        <th>Request Date:</th>
                        <td>2025-01-15</td>
                      </tr>
                      <tr>
                        <th>Reason:</th>
                        <td>Diabetes Management</td>
                      </tr>
                    </tbody>
                  </table>{" "}
                  <button className="btn btn-outline-dark mt-1">
                    View More
                  </button>
                </div>

                <div className="container-box h-225 my-1">
                  <h3 className="pb-2 mb-3">Dosage Instructions:</h3>
                  <table className="table table-borderless mb-3 me-5">
                    <tbody>
                      <tr>
                        <th>Dosage:</th>
                        <td> 500mg</td>
                      </tr>
                      <tr>
                        <th>Frequency:</th>
                        <td> Twice Daily (Morning, Evening)</td>
                      </tr>
                      <tr>
                        <th>Route:</th>
                        <td>Oral</td>
                      </tr>
                      <tr>
                        <th>Duration</th>
                        <td>30 Days</td>
                      </tr>

                      <tr>
                        <th>Status:</th>
                        <td>
                          <span className="">Pending</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <button className="btn btn-outline-dark mt-2">
                    View More
                  </button>
                </div>
              </div>
              {/* Mark as Reviewed Button */}
              <div className="d-flex justify-content-center mt-4">
                <button className="btn btn-dark me-3 my-">
                  Reject Request
                </button>
                <button className="btn btn-dark mx-3 my-1">
                  Approve Request
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicatonRequestTest;
