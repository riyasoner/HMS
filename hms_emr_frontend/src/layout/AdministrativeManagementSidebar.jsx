import React from "react";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ClinicalEmrHeader from "../components/ClinicalManagement/ClinicalManagementDashbord/ClinicalEmrHeader";
const AdministrativemenagmentSidebar = ({
  collapsed,
  menuItemClick,
  onBack,
}) => {
  const [openSubmenu, setOpenSubmenu] = useState(null); // Tracks the open submenu
  const navigate = useNavigate();
  const location = useLocation();

  const toggleSubmenu = (menuName) => {
    setOpenSubmenu((prev) => (prev === menuName ? null : menuName));
  };

  // Function to check if a path is active
  const isActive = (path) => {
    return location.pathname === path;
  };

  // Function to check if any of the subm enu items are active
  const isSubmenuActive = (paths) => {
    return paths.some((path) => location.pathname.startsWith(path));
  };
  return (
    <div className={`sidebar-container ${collapsed ? "collapsed" : ""}`}>
      {/* <ClinicalEmrHeader /> */}
      <div className="sidebar">
        <ul className="menu">
          {/* Dashboard Section */}
          <li className={`menu-item ${isActive("/dashboard") ? "active" : ""}`}>
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/dashboard");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-cubes"></i>
              <span className="menu-text">Dashboard</span>
            </div>
          </li>

          {/* Patient Management Section */}
          {/* <li className={`menu-item ${isSubmenuActive(["/registration", "/patientprofiles","/appointmentscheduling","/patienthistory","/billingpayments"]) ? "active" : ""}`}>
          <div className="menu-link menu-i" onClick={() => toggleSubmenu("registration")}>
            <i className="fa-solid fa-list-check"></i>
            <span className="menu-text">Patient Management</span>
            <i className={`fa-solid fa-chevron-down submenu-arrow ${openSubmenu === "Registration" ? "rotated" : ""}`}></i>
          </div>
        </li> */}
          {/* <ul className={`submenu ${openSubmenu === "registration" ? "expanded" : "collapsed"}`}>
          <li className={`submenu-item ${isActive("/registration") ? "active" : ""}`}
            onClick={() => {navigate("/registration");setOpenSubmenu(null);menuItemClick();}}>
            <i className="fa-solid fa-arrow-trend-up"></i> Registration
          </li>
          <li className={`submenu-item ${isActive("/patientprofiles") ? "active" : ""}`}
            onClick={() => {
              navigate("/patientprofiles");
              setOpenSubmenu(null);menuItemClick();
            }}>
            <i className="fa-solid fa-arrow-trend-up"></i> Patient Profiles
          </li>
          <li className={`submenu-item ${isActive("/appointmentscheduling") ? "active" : ""}`}
            onClick={() => {
              navigate("/appointmentscheduling");
              setOpenSubmenu(null);menuItemClick();
            }}>
            <i className="fa-solid fa-arrow-trend-up"></i> Appointment Scheduling
          </li>
          <li className={`submenu-item ${isActive("/Patient History") ? "active" : ""}`}
            onClick={() => {
              navigate("/patienthistory");
              setOpenSubmenu(null);menuItemClick();
            }}>
            <i className="fa-solid fa-arrow-trend-up"></i> Patient History
          </li>
          <li className={`submenu-item ${isActive("/billingpayments") ? "active" : ""}`}
            onClick={() => {
              navigate("/billingpayments");
              setOpenSubmenu(null);menuItemClick();
            }}>
            <i className="fa-solid fa-arrow-trend-up"></i> Billing & Payments
          </li>
        </ul> */}
          {/* HR and Payroll Section */}
          <li
            className={`menu-item ${isActive("/hr") ? "active" : ""}`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/hr");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-chart-line"></i>
              <span className="menu-text">HR</span>
            </div>
          </li>

           <li
            className={`menu-item ${isActive("/payroll") ? "active" : ""}`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/payroll");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-chart-line"></i>
              <span className="menu-text">Payroll</span>
            </div>
          </li>
          
          {/* HR and Payroll Section */}
          {/* Facility Management Section */}
           <li
            className={`menu-item ${
              isActive("/departmenthistory") ? "active" : ""
            }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/departmenthistory");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-chart-line"></i>
              <span className="menu-text">Department History</span>
            </div>
          </li>
             <li
            className={`menu-item ${
              isActive("/staffhistory") ? "active" : ""
            }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/staffhistory");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-chart-line"></i>
              <span className="menu-text">Staff History</span>
            </div>
          </li>
          <li
            className={`menu-item ${
              isActive("/facilitymanagement") ? "active" : ""
            }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/facilitymanagement");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-chart-line"></i>
              <span className="menu-text">Facility Management</span>
            </div>
          </li>
          {/* Facility Management Section */}
          {/* Compliance Tracking Section */}
          <li
            className={`menu-item ${
              isActive("/compliancetracking") ? "active" : ""
            }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/compliancetracking");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-chart-line"></i>
              <span className="menu-text">Compliance Tracking</span>
            </div>
          </li>
          {/* Compliance Tracking Section */}

          {/* log out */}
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
          {/* log out */}
        </ul>
      </div>
    </div>
  );
};

export default AdministrativemenagmentSidebar;
