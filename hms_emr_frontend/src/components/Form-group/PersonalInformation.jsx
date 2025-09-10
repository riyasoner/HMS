import React from "react";
import { Link } from "react-router-dom";

function PersonalInformation() {
  return (
    <div className="add-personal-detail-sec">
      <div className="container p-4">
        <div className="bg-white p-4 rounded-3">
          <div>
            <h2>Add New Patient</h2>
            <p className="breadcrumb-item">Home / Add New Patient</p>
          </div>
          {/* Personal Information Section */}
          <div className="my-3 mx-md-5 px-md-5">
            <div className="border-bottom d-flex justify-content-center">
              <h4 className="fw-bold">Personal Information</h4>
            </div>

            <form>
              <div className="row">
                {/* Column 1 */}
                <div className="col-md-4 col-12 mb-md-3">
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Full Name"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Emergency Contact"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Unique Health ID"
                    />
                  </div>
                </div>

                {/* Column 2 */}
                <div className="col-md-4 col-12 mb-md-3">
                  <div className="m-3">
                    <input
                      type="date"
                      className="form-control p-3"
                      placeholder="Date of Birth"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Aadhar No"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="tel"
                      className="form-control p-3"
                      placeholder="Phone Number"
                    />
                  </div>
                </div>

                {/* Column 3 */}
                <div className="col-md-4 col-12 mb-3">
                  <div className="m-3">
                    <select className="form-select p-3">
                      <option value="" className="text-muted">
                        Gender
                      </option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="m-3">
                    <input
                      type="tel"
                      className="form-control p-3"
                      placeholder="Contact"
                    />
                  </div>
                </div>
              </div>

              {/* Next Button */}
              <div className="d-flex align-items-end justify-content-center p-3">
                <Link to="/medicalhistory">
                  <button type="button" className="btn btn-dark">
                    Next
                  </button>
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PersonalInformation;
