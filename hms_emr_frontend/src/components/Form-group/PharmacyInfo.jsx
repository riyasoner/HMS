import React from "react";
import { Link } from "react-router-dom";

function PharmacyInfo() {
  return (
    <div className="add-pharmacy-info-sec">
      <div className="container p-4">
        <div className="bg-white p-4 rounded-3">
          <div>
            <h2>Add New Patient</h2>
            <p className="breadcrumb-item">Home / Add New Patient</p>
          </div>
          {/* Personal Information Section */}
          <div className="mb-4 mx-5 px-5">
            <div className="border-bottom d-flex justify-content-center">
              <h4 className="fw-bold">Pharmacy Info</h4>
            </div>

            <form>
              <div className="row">
                {/* Column 1 */}
                <div className="col-md-4 col-12 mb-3">
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Pharmacy Name"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Pharmacist Name"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Current Medications"
                    />
                  </div>
                </div>

                {/* Column 2 */}
                <div className="col-md-4 col-12 mb-3">
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Pharmacy Address"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="email"
                      className="form-control p-3"
                      placeholder="Pharmacy Email"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Allergies"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="date"
                      className="form-control p-3"
                      placeholder="Refill Reminder Date"
                    />
                  </div>
                </div>

                {/* Column 3 */}
                <div className="col-md-4 col-12 mb-3">
                  <div className="m-3">
                    <input
                      type="tel"
                      className="form-control p-3"
                      placeholder="Phone Number"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Prescription Details"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Preferred Pharmacy"
                    />
                  </div>
                </div>
              </div>

              {/* Next Button */}
              <div className="d-flex align-items-end justify-content-center pt-3">
                <Link to="/insurancebillinginfo">
                  <button type="button" className="btn btn-light mx-2 my-1">
                    Back
                  </button>
                </Link>
                <Link to="/labinfo">
                  <button type="button" className="btn btn-dark mx-2 my-1">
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

export default PharmacyInfo;
