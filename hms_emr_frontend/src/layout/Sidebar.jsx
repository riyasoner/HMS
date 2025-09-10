import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css";
import Slider from "./Slider"; // Import the Slider component

const Sidebar = ({
  collapsed,
  menuItemClick,
  onEMRClick,
  onpatientManagementClick,
  onLaboandDiagClick,
  onPharmacyManagementClick,
  onFinancialManagementClick,
  onCommunicationTelemedicineClick,
  onInventoryProcurementClick,
  onAdministrativeManagementClick,
  onReportAnalyticsClick,
  onDocterStaffManagementClick,
}) => {
  const [openSubmenu, setOpenSubmenu] = useState(null); // Tracks the open submenu
  const [sliderContent, setSliderContent] = useState(null); // Tracks the content for the slider
  const navigate = useNavigate();
  const location = useLocation();
  const userType = localStorage.getItem("userType");
  const toggleSubmenu = (menuName) => {
    setOpenSubmenu((prev) => (prev === menuName ? null : menuName));
  };

  const showSlider = (content) => {
    setSliderContent(content);
  };

  const closeSlider = () => {
    setSliderContent(null);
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
          <li
            className={`menu-item ${isSubmenuActive([
              "/registration",
              "/patientprofiles",
              "/appointmentscheduling",
              "/patienthistory",
              "/billingpayments",

            ])
              ? "active"
              : ""
              }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => toggleSubmenu("registration")}
            >
              <i className="fa-solid fa-list-check"></i>
              <span className="menu-text">Patient Management</span>
              <i
                className={`fa-solid fa-chevron-down submenu-arrow ${openSubmenu === "registration" ? "rotated" : ""
                  }`}
              ></i>
            </div>
          </li>

          <ul
            className={`submenu ${openSubmenu === "registration" ? "expanded" : "collapsed"
              }`}
          >
            {" "}
            <li
              className={`submenu-item ${isActive("/registration") ? "active" : ""
                }`}
              onClick={() => {
                onpatientManagementClick();
                setOpenSubmenu(null);
                menuItemClick();
                navigate("/registration");
                showSlider("Registration Content"); // Show slider with content
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Registration
            </li>
            {/* <li
              className={`submenu-item ${
                isActive("/registration") ? "active" : ""
              }`}
              onClick={() => {
                navigate("/registration");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Registration
            </li> */}
            <li
              className={`submenu-item ${isActive("/patientprofiles") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/patientprofiles");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Patient Profiles
            </li>
            <li
              className={`submenu-item ${isActive("/appointmentscheduling") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/appointmentscheduling");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Appointment
              Scheduling
            </li>
            <li
              className={`submenu-item ${isActive("/billingpayments") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/billingpayments");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Billing & Payments
            </li>
            <li
              className={`submenu-item ${isActive("/viewReferralPatient") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/viewReferralPatient");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i>View Referral Patient
            </li>

          </ul>
          {/* Doctor and Staff Management Section */}
          <li
            className={`menu-item ${isSubmenuActive(["/doctorprofiles", "/docterdetail", "/scheduleAppointmentList", "/admin/doctor-details", "/admin/edit-availability"])
              ? "active"
              : ""
              }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => toggleSubmenu("doctorprofiles")}
            >
              <i className="fa-solid fa-list-check"></i>
              <span className="menu-text">Doctor and Staff Management</span>
              <i
                className={`fa-solid fa-chevron-down submenu-arrow ${openSubmenu === "doctorprofiles" ? "rotated" : ""
                  }`}
              ></i>
            </div>
          </li>
          <ul
            className={`submenu ${openSubmenu === "doctorprofiles" ? "expanded" : "collapsed"
              }`}
          >
            <li
              className={`submenu-item ${isActive("/doctorprofiles") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/doctorprofiles");
                onDocterStaffManagementClick();
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Doctor Profiles
            </li>
            <li
              className={`submenu-item ${isActive("/docterdetail") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/admin/doctor-details");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Doctor Detail
            </li>
          </ul>

          {/* Clinical Management Section */}
          <li
            className={`menu-item ${isSubmenuActive([
              "/emr",
              "/outpatient",
              "/Inpatient",
              "/Emergency Department",
            ])
              ? "active"
              : ""
              }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => toggleSubmenu("emr")}
            >
              <i className="fa-solid fa-arrow-trend-up"></i>
              <span className="menu-text">Clinical Management </span>
              <i
                className={`fa-solid fa-chevron-down submenu-arrow ${openSubmenu === "emr" ? "rotated" : ""
                  }`}
              ></i>
            </div>
          </li>
          <ul
            className={`submenu ${openSubmenu === "emr" ? "expanded" : "collapsed"
              }`}
          >
            <li
              className={`submenu-item ${isActive("/emr") ? "active" : ""}`}
              onClick={() => {
                if (userType === "admin") {
                  navigate("/adminclinicaldashboard");
                } else {
                  navigate("/clinicaldashboard");
                }
                onEMRClick();
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> EMR
            </li>

            <li
              className={`submenu-item ${isActive("/outpatient") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/outpatient");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Outpatient (OPD)
            </li>
            {/* <li
              className={`submenu-item ${
                isActive("/serviceswo") ? "active" : ""
              }`}
              onClick={() => {
                navigate("/serviceswo");
                setOpenSubmenu(null); menuItemClick();
              }}>
              <i className="fa-solid fa-arrow-trend-up"></i> Inpatient (IPD)
            </li>
            <li
              className={`submenu-item ${
                isActive("/honoring") ? "active" : ""
              }`}
              onClick={() => {
                navigate("/honoring");
                setOpenSubmenu(null); menuItemClick();
              }}>
              <i className="fa-solid fa-arrow-trend-up"></i> Emergency Department
              </li> */}
          </ul>

          {/* Laboratory and Diagnostic Management Section */}
          <li
            className={`menu-item ${isSubmenuActive([
              "/testrequests",
              "/resultsintegration",
              "/inventorymanagement",
            ])
              ? "active"
              : ""
              }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => toggleSubmenu("testrequests")}
            >
              <i className="fa-solid fa-arrow-trend-up"></i>
              <span className="menu-text">Laboratory and Diagnostic </span>
              <i
                className={`fa-solid fa-chevron-down submenu-arrow ${openSubmenu === "testrequests" ? "rotated" : ""
                  }`}
              ></i>
            </div>
          </li>
          <ul
            className={`submenu ${openSubmenu === "testrequests" ? "expanded" : "collapsed"
              }`}
          >
            {/* <li
              className={`submenu-item ${isActive("/labmodule/createLab") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/labmodule/createLab");

                onLaboandDiagClick();
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Create Lab
            </li> */}
            <li
              className={`submenu-item ${isActive("/viewLab") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/viewLab");

                onLaboandDiagClick();
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> view Lab
            </li>

            <li
              className={`submenu-item ${isActive("/testrequests") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/testrequests");

                onLaboandDiagClick();
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Test Requests
            </li>

            {/* <li
              className={`submenu-item ${
                isActive("/testrequests") ? "active" : ""
              }`}
              onClick={() => {
                navigate("/testrequests");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Test Requests
            </li> */}
            <li
              className={`submenu-item ${isActive("/resultsintegration") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/resultsintegration");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Results Integration
            </li>
            <li
              className={`submenu-item ${isActive("/inventorymanagement") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/inventorymanagement");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Inventory
              Management
            </li>
          </ul>

          {/* Pharmacy Managements Section */}

          <li
            className={`menu-item ${isSubmenuActive([
              "/viewpharmacist",
              "/inventorycontrol",
              "/prescriptionmanagement",
              "/billingintegrationadmin",
            ])
              ? "active"
              : ""
              }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => toggleSubmenu("inventorycontrol")}
            >
              <i className="fa-solid fa-arrow-trend-up"></i>
              <span className="menu-text">Pharmacy Managements </span>
              <i
                className={`fa-solid fa-chevron-down submenu-arrow ${openSubmenu === "inventorycontrol" ? "rotated" : ""
                  }`}
              ></i>
            </div>
          </li>
          
          <ul
            className={`submenu ${openSubmenu === "inventorycontrol" ? "expanded" : "collapsed"
              }`}
          >
             <li
              className={`submenu-item ${isActive("viewpharmacist") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/viewpharmacist");

                onPharmacyManagementClick();
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> View Pharmacist
            </li>
            <li
              className={`submenu-item ${isActive("/inventorycontrol") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/inventorycontrol");

                onPharmacyManagementClick();
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Inventory Control
            </li>
            <li
              className={`submenu-item ${isActive("/prescriptionmanagement") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/prescriptionmanagement");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Prescription
              Management
            </li>
            <li
              className={`submenu-item ${isActive("/billingintegrationadmin") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/billingintegrationadmin");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Billing Integration
            </li>
          </ul>

          {/* Pharmacy Managements Section */}

          {/* Financial Management Section */}
          <li
            className={`menu-item ${isSubmenuActive([
              "/revenuedashboard",
              "/claimsmanagement",
              "/invoicehistory",
            ])
              ? "active"
              : ""
              }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => toggleSubmenu("revenuedashboard")}
            >
              <i className="fa-solid fa-arrow-trend-up"></i>
              <span className="menu-text">Financial Management</span>
              <i
                className={`fa-solid fa-chevron-down submenu-arrow ${openSubmenu === "revenuedashboard" ? "rotated" : ""
                  }`}
              ></i>
            </div>
          </li>
          <ul
            className={`submenu ${openSubmenu === "revenuedashboard" ? "expanded" : "collapsed"
              }`}
          >
            <li
              className={`submenu-item ${isActive("/revenuedashboard") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/revenuedashboard");

                onFinancialManagementClick();
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Revenue Dashboard
            </li>
            <li
              className={`submenu-item ${isActive("/claimsmanagement") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/claimsmanagement");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Claims Management
            </li>
            <li
              className={`submenu-item ${isActive("/invoicehistory") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/invoicehistory");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Invoice History
            </li>
          </ul>
          {/* Financial Management Section */}

          {/* Inventory & Procurement Section */}

          <li
            className={`menu-item ${isSubmenuActive(["/procurementdashboard", "/inventorytracking"])
              ? "active"
              : ""
              }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => toggleSubmenu("procurementdashboard")}
            >
              <i className="fa-solid fa-file-contract"></i>
              <span className="menu-text">Inventory & Procurement</span>
              <i
                className={`fa-solid fa-chevron-down submenu-arrow ${openSubmenu === "procurementdashboard" ? "rotated" : ""
                  }`}
              ></i>
            </div>
          </li>
          <ul
            className={`submenu ${openSubmenu === "procurementdashboard" ? "expanded" : "collapsed"
              }`}
          >
            
            <li
              className={`submenu-item ${isActive("/procurementdashboard") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/procurementdashboard");

                onInventoryProcurementClick();
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Procurement
              Dashboard
            </li>
            <li
              className={`submenu-item ${isActive("/inventorytracking") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/inventorytracking");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i>Inventory Tracking
            </li>
             <li
              className={`submenu-item ${isActive("/bedinventory") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/bedinventory");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i>Bed Inventory 
            </li>
             <li
              className={`submenu-item ${isActive("/assignbed") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/assignbed");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i>Assigned Bed List
            </li>
          </ul>
          {/* Inventory & Procurement Section */}

          {/* Administrative Management Section */}
          <li
            className={`menu-item ${isSubmenuActive([
              "/hr",
              "/facilitymanagement",
              "/compliancetracking",
            ])
              ? "active"
              : ""
              }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => toggleSubmenu("hr")}
            >
              <i className="fa-solid fa-file-contract"></i>
              <span className="menu-text">Administrative Management</span>
              <i
                className={`fa-solid fa-chevron-down submenu-arrow ${openSubmenu === "hr" ? "rotated" : ""
                  }`}
              ></i>
            </div>
          </li>
          <ul
            className={`submenu ${openSubmenu === "hr" ? "expanded" : "collapsed"
              }`}
          >
            <li
              className={`submenu-item ${isActive("/hr") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/hr");

                onAdministrativeManagementClick();
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> HR 
            </li>
             <li
              className={`submenu-item ${isActive("/payroll") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/payroll");

                onAdministrativeManagementClick();
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Payroll
            </li>
            <li
              className={`submenu-item ${isActive("/departmenthistory") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/departmenthistory");

                onAdministrativeManagementClick();
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Department History
            </li>
               {/* <li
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
          </li> */}
           <li
              className={`submenu-item ${isActive("/staffhistory") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/staffhistory");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Staff History
            </li>
            <li
              className={`submenu-item ${isActive("/facilitymanagement") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/facilitymanagement");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Facility Management
            </li>
            <li
              className={`submenu-item ${isActive("/compliancetracking") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/compliancetracking");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Compliance Tracking
            </li>
          </ul>
          {/* Administrative Management Section */}

          {/* Reporting & Analytics Section */}
          <li
            className={`menu-item ${isSubmenuActive([
              "/realtimedashboard",
              "/Custom Reports",
              "/Predictive Analytics",
            ])
              ? "active"
              : ""
              }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => toggleSubmenu("realtimedashboard")}
            >
              <i className="fa-solid fa-file-contract"></i>
              <span className="menu-text">Reporting & Analytics</span>
              <i
                className={`fa-solid fa-chevron-down submenu-arrow ${openSubmenu === "realtimedashboard" ? "rotated" : ""
                  }`}
              ></i>
            </div>
          </li>
          <ul
            className={`submenu ${openSubmenu === "realtimedashboard" ? "expanded" : "collapsed"
              }`}
          >
            <li
              className={`submenu-item ${isActive("/realtimedashboard") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/realtimedashboard");

                onReportAnalyticsClick();
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Real-Time Dashboard
            </li>
            <li
              className={`submenu-item ${isActive("/customreports") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/customreports");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Custom Reports
            </li>
            <li
              className={`submenu-item ${isActive("/Predictiveanalytics") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/Predictiveanalytics");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Predictive
              Analytics
            </li>
          </ul>
          {/* Reporting & Analytics Section */}

          {/* Communication & Telemedicine */}
          <li
            className={`menu-item ${isSubmenuActive([
              "/patientcommunication",
              "/telemedicine",
              "/centermanagement",
            ])
              ? "active"
              : ""
              }`}
          >
            <div
              className="menu-link menu-i"
              onClick={() => toggleSubmenu("patientcommunication")}
            >
              <i className="fa-solid fa-arrow-trend-up"></i>
              <span className="menu-text">Communication & Telemedicine</span>
              <i
                className={`fa-solid fa-chevron-down submenu-arrow ${openSubmenu === "patientcommunication" ? "rotated" : ""
                  }`}
              ></i>
            </div>
          </li>
          <ul
            className={`submenu ${openSubmenu === "patientcommunication" ? "expanded" : "collapsed"
              }`}
          >
            <li
              className={`submenu-item ${isActive("/patientcommunication") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/patientcommunication");

                onCommunicationTelemedicineClick();
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Patient
              Communication
            </li>
            {/* <li
              className={`submenu-item ${isActive("/telemedicine") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/telemedicine");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Telemedicine
            </li> */}

             {/* <li
              className={`submenu-item ${isActive("/telemedicineScheduled") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/telemedicineScheduled");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Telemedicine Scheduled
            </li> */}
            {/* <li
              className={`submenu-item ${isActive("/centermanagement") ? "active" : ""
                }`}
              onClick={() => {
                navigate("/centermanagement");
                setOpenSubmenu(null);
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-arrow-trend-up"></i> Call Center
              Management
            </li> */}
          </ul>
          {/* Communication & Telemedicine */}
          {/* Add category and Sub Category */}
          <li className={`menu-item ${isActive("/setting") ? "active" : ""}`}>
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/setting");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-chart-line"></i>
              <span className="menu-text">Settings</span>
            </div>
          </li>
          {/* Add category and Sub Category */}
          <li className={`menu-item ${isActive("/Log out") ? "active" : ""}`}>
            <div
              className="menu-link menu-i"
              onClick={() => {
                navigate("/");
                menuItemClick();
              }}
            >
              <i className="fa-solid fa-chart-line"></i>
              <span className="menu-text">Log out</span>
            </div>
          </li>
        </ul>
      </div>
      {sliderContent && (
        <Slider content={sliderContent} onClose={closeSlider} />
      )}
    </div>
  );
};

export default Sidebar;
