import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const DocterStaffManageSidebar = ({ collapsed, menuItemClick, onBack }) => {
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const userType = localStorage.getItem("userType");

  const isActive = (path) => location.pathname === path;

  const isSubmenuActive = (paths) =>
    paths.some((path) => location.pathname.startsWith(path));

  return (
    <div className={`sidebar-container ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar">
        <ul className="menu">
          {userType !== "admin" && (
            <>
              <li className={`menu-item ${isActive("/clinicaldashboard") ? "active" : ""}`}>
                <div className="menu-link menu-i" onClick={() => {
                  navigate("/clinicaldashboard");
                  menuItemClick();
                }}>
                  <i className="fa-solid fa-cubes"></i>
                  <span className="menu-text">Dashboard</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/scheduleAppointment") ? "active" : ""}`}>
                <div className="menu-link menu-i" onClick={() => {
                  navigate("/scheduleAppointmentList1");
                  menuItemClick();
                }}>
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Schedule Appointment</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/docterdetail") ? "active" : ""}`}>
                <div className="menu-link menu-i" onClick={() => {
                  navigate("/docterdetail");
                  menuItemClick();
                }}>
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Availability Detail</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/doctorPatientList") || isSubmenuActive(["/doctor/patient-history", "/doctor/add-patient-visit"]) ? "active" : ""}`}>
                <div className="menu-link menu-i" onClick={() => {
                  navigate("/doctorPatientList");
                  menuItemClick();
                }}>
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Your Patient</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/prescribeMedication") ? "active" : ""}`}>
                <div className="menu-link menu-i" onClick={() => {
                  navigate("/prescribeMedication");
                  menuItemClick();
                }}>
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Medication</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/labmodule") ? "active" : ""}`}>
                <div className="menu-link menu-i" onClick={() => {
                  navigate("/labmodule");
                  menuItemClick();
                }}>
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Lab</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/radiologymodule") ? "active" : ""}`}>
                <div className="menu-link menu-i" onClick={() => {
                  navigate("/radiologymodule");
                  menuItemClick();
                }}>
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Radiology</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/pathologymodule") ? "active" : ""}`}>
                <div className="menu-link menu-i" onClick={() => {
                  navigate("/pathologymodule");
                  menuItemClick();
                }}>
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Pathology</span>
                </div>
              </li>

              <li className={`menu-item ${isActive("/telemedicineRequest") ? "active" : ""}`}>
                <div className="menu-link menu-i" onClick={() => {
                  navigate("/telemedicineRequest");
                  menuItemClick();
                }}>
                  <i className="fa-solid fa-chart-line"></i>
                  <span className="menu-text">Telemedicine Request</span>
                </div>
              </li>
            </>
          )}

          {/* Always visible to all users, including admin */}
          <li className={`menu-item ${isActive("/doctorprofiles") ? "active" : ""}`}>
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/doctorprofiles");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-chart-line"></i>
              <span className="menu-text">
                {userType === "doctor" ? "My Profile" : "Doctor Profiles"}
              </span>
            </div>
          </li>

          {/* Only visible to admin or specific roles (optional logic shown) */}
          {userType === "admin" && (
            <li
              className={`menu-item ${isActive("/admin/doctor-details") ? "active" : ""}`}
              onClick={() => {
                navigate("/admin/doctor-details");
                menuItemClick();
              }}
            >
              <div className="menu-link menu-i">
                <i className="fa-solid fa-arrow-trend-up"></i>
                <span className="menu-text">Doctor Detail</span>
              </div>
            </li>
          )}

          {/* Hide logout from admin too if needed */}
          {userType !== "admin" && (
            <li className={`menu-item ${isActive("/logout") ? "active" : ""}`}>
              <div className="menu-link menu-i" onClick={() => {
                navigate("/logout");
                menuItemClick();
              }}>
                <i className="fa-solid fa-chart-line"></i>
                <span className="menu-text">Log out</span>
              </div>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default DocterStaffManageSidebar;
