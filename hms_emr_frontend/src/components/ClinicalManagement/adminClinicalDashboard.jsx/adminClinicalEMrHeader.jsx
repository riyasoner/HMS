import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../ClinicalManagementDashbord/ClinicalEmrHeader.css";
import useUserType from "../../../service/getUserType";

const ClinicalEmrHeader = () => {
  const userType = useUserType();
  const location = useLocation();

  // ✅ Tabs configuration
  const tabs = [
    { path: "/adminclinicaldashboard", label: "Dashboard" },
    { path: "/adminLabModule", label: "Labs", count: 5 },
    { path: "/adminRadiolgyModule", label: "Radiology", count: 34 },
    { path: "/adminPathologyModule", label: "Pathology", count: 54 },
    { path: "/adminReferralDetailsModule", label: "RD", count: 54 },
    { path: "/adminTelemedicineScheduleModule", label: "TS", count: 75 }
  ];

  // ✅ Tabs hidden for patients (only visible for doctors/admins)
  const restrictedTabs = [
    { path: "/adminipdmodule", label: "IPD", count: 89, appointmentType: "IPD" },
    { path: "/adminopdmodule", label: "OPD", count: 89, appointmentType: "OPD" },
    { path: "/adminemergencymodule", label: "Emergency", count: 89, appointmentType: "Emergency" },
    { path: "/adminhandoffmodule", label: "Handoff", count: 89, appointmentType: "Handoff" },
    { path: "/adminmrmodule", label: "MR", count: 60, appointmentType: "MR" },

  ];

  return (
    <div className="custom-tabs-container px-4 " style={{ zIndex: "0" }}>
      {/* ✅ Search bar */}
      <input
        className="form-control custom-search-input me-2"
        type="search"
        placeholder="Search"
        aria-label="Search"
      />

      <ul className="nav custom-nav-tabs" id="myTab" role="tablist">
        {/* ✅ Render common tabs */}
        {tabs.map((tab) => (
          <li key={tab.path} className="custom-nav-item" role="presentation">
            <Link to={tab.path}>
              <button
                className={`custom-nav-link ${location.pathname === tab.path ? "active" : ""}`}
                type="button"
                role="tab"
              >
                {tab.label} {tab.count && <span className="custom-badge">{tab.count}</span>}
              </button>
            </Link>
          </li>
        ))}

        {/* ✅ Render restricted tabs only for doctors/admins */}
        {(userType === "doctor" || userType === "admin") &&
        
          restrictedTabs.map((tab) => {
            
            return (
              <li key={tab.path} className="custom-nav-item" role="presentation">
                <Link
                  to={
                    tab.appointmentType
                      ? {
                        pathname: tab.path,
                        state: { appointmentType: tab.appointmentType }, // ✅ pass if available
                      }
                      : tab.path
                  }
                >
                  <button
                    className={`custom-nav-link ${location.pathname === tab.path ? "active" : ""
                      }`}
                    type="button"
                    role="tab"
                  >
                    {tab.label} <span className="custom-badge">{tab.count}</span>
                  </button>
                </Link>
              </li>
            );
          })}

      </ul>
    </div>
  );
};

export default ClinicalEmrHeader;
