import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import useUserType from "../service/getUserType";

const LaboandDiagsidebar = ({ collapsed, menuItemClick }) => {
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const userType = useUserType();

  const toggleSubmenu = (menuName) => {
    setOpenSubmenu((prev) => (prev === menuName ? null : menuName));
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className={`sidebar-container ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar">
        <ul className="menu">

          {/* Dashboard Section */}
          {/* <li className={`menu-item ${isActive("/dashboard") ? "active" : ""}`}>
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
          </li> */}

          {/* Test Request Section */}
          <li className={`menu-item ${isActive("/testrequests") ? "active" : ""}`}>
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/testrequests");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-chart-line"></i>
              <span className="menu-text">Test Request</span>
            </div>
          </li>

          {/* Create Lab - Visible only for Admin */}

          {userType === "admin" && (
            <li className={`menu-item ${isActive("/viewLab") ? "active" : ""}`}>
              <div
                className="menu-link menu-i"
                onClick={() => {
                  navigate("/viewLab");
                  menuItemClick();
                }}
              >
                <i className="fa-solid fa-flask"></i>
                <span className="menu-text"> view Lab</span>
              </div>
            </li>
          )}

          {/* Results Integration Section */}
          <li className={`menu-item ${isActive("/resultsintegration") ? "active" : ""}`}>
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/resultsintegration");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-vial"></i>
              <span className="menu-text">Results Integration</span>
            </div>
          </li>

          {/* Inventory Management Section */}
          <li className={`menu-item ${isActive("/inventorymanagement") ? "active" : ""}`}>
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/inventorymanagement");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-boxes-stacked"></i>
              <span className="menu-text">Inventory Management</span>
            </div>
          </li>

          {/* Logout */}
          <li className={`menu-item ${isActive("/logout") ? "active" : ""}`}>
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/logout");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-sign-out-alt"></i>
              <span className="menu-text">Log out</span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default LaboandDiagsidebar;
