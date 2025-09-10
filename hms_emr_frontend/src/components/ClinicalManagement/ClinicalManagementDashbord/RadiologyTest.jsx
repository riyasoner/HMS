import { Link } from "react-router-dom";
const RadiologyTest = () => {
  return (
    <div className="relative flex flex-col items-center max-w-lg gap-4 p-6 rounded-md shadow-md sm:py-8 sm:px-12 dark:bg-gray-50 dark:text-gray-800">
      <div className="radiolog-test">
        <div className="container">
          <div className="radiolog-test-sec">
            <div className=" bg-white p-3 rounded-3 shadow">
              {/* Patient Information Section */}
              <Link to="/radiologymodule">
                <div className="d-flex justify-content-end ">
                  <button className="btn btn-outline-dark">Back</button>
                </div>
              </Link>
              <div className="row">
                {/* Patient Information */}
                <div className="row">
                  <div className="col-md-6 col-12 my-1">
                    <div className="container-box h-225">
                      <h3 className="pb-2">Patient Information</h3>
                      <div className="table-responsive">
                        <table className="table   table-borderless ">
                          <tbody>
                            {" "}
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
                  </div>

                  {/* Pathology Test Details */}
                  <div className="col-md-6 col-12 my-1">
                    <div className="container-box h-225">
                      <h3 className="pb-2 mb-3">Rediology Test Details</h3>
                      <div className="table-responsive">
                        <table className="table   table-borderless ">
                          <tbody>
                            {" "}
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
                        </table>
                        <button className="btn btn-outline-dark mt-2">
                          View More
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mark as Reviewed Button */}
              <div className="d-flex justify-content-center mt-5 py-5">
                <button className="btn btn-dark me-3">Reject Request</button>
                <button className="btn btn-dark mx-3">Approve Request</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RadiologyTest;
