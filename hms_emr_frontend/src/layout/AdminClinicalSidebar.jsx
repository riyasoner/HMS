import React from "react";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const AdminClinicalSidebar = ({ collapsed, menuItemClick, onBack }) => {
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

        
          <li
            className={`menu-item ${
              isActive("/outpatient") ? "active" : ""
            }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/outpatient");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-chart-line"></i>
              <span className="menu-text">OutPatient (OPD)</span>
            </div>
          </li>
          {/* Test Request Section */}
          {/* Results Integration Section */}
          <li
            className={`menu-item ${
              isActive("/adminclinicaldashboard") ? "active" : ""
            }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/adminclinicaldashboard");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-chart-line"></i>
              <span className="menu-text">EMR</span>
            </div>
          </li>
       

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

export default AdminClinicalSidebar;
