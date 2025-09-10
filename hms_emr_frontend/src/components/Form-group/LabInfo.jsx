import React from "react";
import { Link } from "react-router-dom";
function LabInfo() {
  return (
    <div className="add-Lab-info-sec">
      <div className="container p-4">
        <div className="bg-white p-4 rounded-3">
          <div>
            <h2>Add New Patient</h2>
            <p className="breadcrumb-item">Home / Add New Patient</p>
          </div>

          {/* Personal Information Section */}
          <div className="my-3 mx-md-5 px-md-5">
            <div className="border-bottom d-flex justify-content-center">
              <h4 className="fw-bold">Lab Info</h4>
            </div>

            <form>
              <div className="row">
                {/* Column 1 */}
                <div className="col-md-4 col-12 mb-md-3">
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Lab Name"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Lab Technician Name"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Test Date"
                    />
                  </div>
                </div>

                {/* Column 2 */}
                <div className="col-md-4 col-12 mb-md-3">
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Lab Address"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Lab Email"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Test RESULTS (Uplode file)"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Next Lab Visit Date"
                    />
                  </div>
                </div>

                {/* Column 3 */}
                <div className="col-md-4 col-12 mb-3">
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Lab Contact Number"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="test Type"
                    />
                  </div>
                  <div className="m-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Docter Notes"
                    />
                  </div>
                </div>
              </div>

              {/* Next Button */}
              <div className="d-flex align-items-end justify-content-center  p-3">
                <Link to="/pharmacyinfo">
                  <button type="submit" className="btn btn-light mx-2 my-1">
                    Back
                  </button>
                </Link>
                <Link to="">
                  <button type="submit" className="btn btn-dark mx-2 my-1">
                    Save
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
export default LabInfo;
