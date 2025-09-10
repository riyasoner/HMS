import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ClinicalEmrHeader from "../components/ClinicalManagement/ClinicalManagementDashbord/ClinicalEmrHeader";

const ClinicManageSidebar = ({ collapsed, menuItemClick, onBack }) => {
  const [openSubmenu, setOpenSubmenu] = useState(null); // Tracks the open submenu
  const navigate = useNavigate();
  const location = useLocation();
  const userRole = localStorage.getItem("userType")
  const toggleSubmenu = (menuName) => {
    setOpenSubmenu((prev) => (prev === menuName ? null : menuName));
  };

  // Function to check if a path is active
  const isActive = (path) => {
    return location.pathname === path;
  };

  // Function to check if any of the submenu items are active
  const isSubmenuActive = (paths) => {
    return paths.some((path) => location.pathname.startsWith(path));
  };

  return (
    <div className={`sidebar-container ${collapsed ? "collapsed" : ""}`}>
      {/* <ClinicalEmrHeader /> */}
      <div className="sidebar">
        <ul className="menu">
          {/* Always show Dashboard */}
         {/* <li className={`menu-item ${isActive("/clinicaldashboard") ? "active" : ""}`}>
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/clinicaldashboard");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-cubes"></i>
              <span className="menu-text">Dashboard</span>
            </div>
          </li>  */}

          {/* Render items conditionally based on userRole */}
          {userRole === "patient" && (
            <>
                     <li className={`menu-item ${isActive("/clinicaldashboard") ? "active" : ""}`}>
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/clinicaldashboard");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-cubes"></i>
              <span className="menu-text">Dashboard</span>
            </div>
          </li> 

            
              <li className={`menu-item ${isActive("/view_appointment") ? "active" : ""}`}>
                <div
                  className="menu-link menu-i"
                  onClick={() => {
                    navigate("/view_appointment");
                    menuItemClick();
                  }}
                >
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Appointments</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/patientPrescribeMedication") ? "active" : ""}`}>
                <div
                  className="menu-link menu-i"
                  onClick={() => {
                    navigate("/patientPrescribeMedication");
                    menuItemClick();
                  }}
                >
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Medication</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/patienthistory") ? "active" : ""}`}>
                <div
                  className="menu-link menu-i"
                  onClick={() => {
                    navigate("/patienthistory");
                    menuItemClick();
                  }}
                >
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Patients History</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/billingpayments") ? "active" : ""}`}>
                <div
                  className="menu-link menu-i"
                  onClick={() => {
                    navigate("/billingpayments");
                    menuItemClick();
                  }}
                >
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Billing & Payments</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/PatientChart") ? "active" : ""}`}>
                <div
                  className="menu-link menu-i"
                  onClick={() => {
                    navigate("/PatientChart");
                    menuItemClick();
                  }}
                >
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Reports</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/telemedicineAppointmentList") ? "active" : ""}`}>
                <div
                  className="menu-link menu-i"
                  onClick={() => {
                    navigate("/telemedicineAppointmentList");
                    menuItemClick();
                  }}
                >
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Telemedicine</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/notification") ? "active" : ""}`}>
                <div
                  className="menu-link menu-i"
                  onClick={() => {
                    navigate("/notification");
                    menuItemClick();
                  }}
                >
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Notification</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/myprofile") ? "active" : ""}`}>
                <div
                  className="menu-link menu-i"
                  onClick={() => {
                    navigate("/myprofile");
                    menuItemClick();
                  }}
                >
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">My Profile</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/patient_change_password") ? "active" : ""}`}>
                <div
                  className="menu-link menu-i"
                  onClick={() => {
                    navigate("/patient_change_password");
                    menuItemClick();
                  }}
                >
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Setting</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/logout") ? "active" : ""}`}>
                <div
                  className="menu-link menu-i"
                  onClick={() => {
                    navigate("/logout");
                    menuItemClick();
                  }}
                >
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Log out</span>
                </div>
              </li>
            </>
          )}

          {/* For other users (not patients), only show Dashboard */}
          {userRole !== "patient" && (
            <li className={`menu-item ${isActive("/clinicaldashboard") ? "active" : ""}`}>
              <div
                className="menu-link menu-i"
                onClick={() => {
                  navigate("/clinicaldashboard");
                  menuItemClick();
                }}
              >
                <i className="fa-solid fa-cubes"></i>
                <span className="menu-text">Dashboard</span>
              </div>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default ClinicManageSidebar;
