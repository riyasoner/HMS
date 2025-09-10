import React from "react";
import { Link } from "react-router-dom";

const QuickActions = () => {
  return (
    <div className="quick-action">
        <div className="container">
          <div className="add-quick-action-sec">
            <div className="row">
              {/* Register new patient */}
              {/* <div className="col-4">
                <div
                  className="d-flex justify-content-between align-items-center h-100 px-4 py-1 rounded-3"
                  style={{ backgroundColor: "#efefeb" }}
                >
                  <div className="text d-flex justify-content-center align-items-center my-4">
                    <span>
                      <i className="fa-solid fa-clipboard quick-icon"></i>
                    </span>
                    <Link to="/allpatientdetail">
                      <p className="mt-3 ms-3">Register new patient</p>
                    </Link>
                  </div>
                  <span className="text-muted">
                    <i className="fa-solid fa-chevron-right"></i>
                  </span>
                </div>
              </div> */}
  
              {/* Schedule appointment */}
              {/* <div className="col-4">
                <div className="d-flex justify-content-between align-items-center h-100 bg-white px-4 py-1 rounded-3">
                  <div className="text d-flex justify-content-center align-items-center my-4">
                    <span>
                      <i className="fa-solid fa-calendar-minus quick-icon"></i>
                    </span>
                    <p className="ms-3 mt-3">Schedule appointment</p>
                  </div>
                  <span className="text-muted">
                    <i className="fa-solid fa-chevron-right"></i>
                  </span>
                </div>
              </div> */}
            </div>
            
            <div className="row my-3 ">
               
              <div className="col-3  ">
                <Link style={{textDecoration:"none", color:"black"}} to={"/opdmodule"}>
                <div className="d-flex justify-content-between align-items-center h-75 bg-light  py-1 rounded-3">
                  
                  <div className="text d-flex justify-content-center align-items-center my-3">
                    <p className="ms-3">
                     OutPatient </p>
                  </div>
                 
                </div>
                </Link>
              </div>
              
              <div className="col-3 ">
                 <Link to={"/ipdmodule"}  style={{textDecoration:"none", color:"black"}}>
                <div className="d-flex justify-content-between align-items-center h-75 bg-white  py-1 rounded-3">
                  <div className="text d-flex justify-content-center align-items-center my-3">
                    <p className="ms-3">Inpatient</p>
                  </div>
                </div>
                </Link>
              </div>
              
              <div className="col-3 ">
                <Link to={"/emergencymodule"}  style={{textDecoration:"none", color:"black"}}>
  
                <div className="d-flex justify-content-between align-items-center h-75 bg-white bg-light  py-1 rounded-3">
                  <div className="text d-flex justify-content-center align-items-center my-3">
                    <p className="ms-3">Emergency</p>
                  </div>
                </div>
                </Link>
              </div>
              <div className="col-3 ">
                <Link to={"/telemedicinemodule"}  style={{textDecoration:"none", color:"black"}}>
                <div className="d-flex justify-content-between align-items-center h-75 bg-white  py-1 rounded-3">
                  <div className="text d-flex justify-content-center align-items-center my-3">
                    <p className="ms-3">Telemedicine</p>
                  </div>
                </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

export default QuickActions;
