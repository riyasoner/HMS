import { Link } from "react-router-dom";

const PathologyTest = () => {
  return (
    <div className="pathology-test">
      <div className="container">
        <div className="add-pathology-sec">
          <div className=" bg-white p-3 rounded-3 shadow">
            {/* Patient Information Section */}
            <Link to="/pathologymodule">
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
                    <h3 className="pb-2 mb-3">Pathology Test Details</h3>
                    <div className="table-responsive">
                      <table className="table   table-borderless ">
                        <tbody>
                          <tr>
                            <th>Test Name:</th>
                            <td>Complete Blood Count</td>
                          </tr>
                          <tr>
                            <th>Date Ordered:</th>
                            <td>2025-01-13</td>
                          </tr>
                          <tr>
                            <th>Date Resulted:</th>
                            <td>2025-01-15</td>
                          </tr>
                          <tr>
                            <th>Status:</th>
                            <td>Resulted, Not Reviewed</td>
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

            {/* Results Table */}
            <h4 className="mt-4 pb-2">Results Table</h4>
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
                  <tr>
                    <td>Hemoglobin</td>
                    <td>13.5 g/dL</td>
                    <td>13.8–17.2 g/dL</td>
                    <td>
                      <span className="text-muted">Low</span>
                    </td>
                  </tr>
                  <tr>
                    <td>WBC Count</td>
                    <td>
                      6.2 ×10<sup>3</sup>/uL
                    </td>
                    <td>
                      4.0–11.0 ×10<sup>3</sup>/uL
                    </td>
                    <td>
                      <span className="text-muted">Normal</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Platelets</td>
                    <td>
                      190 ×10<sup>3</sup>/uL
                    </td>
                    <td>
                      150–400 ×10<sup>3</sup>/uL
                    </td>
                    <td>
                      <span className="test-muted">Normal</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Hematocrit</td>
                    <td>40%</td>
                    <td>41–50%</td>
                    <td>
                      <span className="text-muted">Low</span>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="d-flex justify-content-center mt-5 py-5">
                <button className="btn btn-dark">Mark as Reviewed</button>
              </div>
            </div>

            {/* Mark as Reviewed Button */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PathologyTest;
