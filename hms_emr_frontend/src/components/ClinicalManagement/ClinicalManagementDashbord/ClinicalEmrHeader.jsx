import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../ClinicalManagementDashbord/ClinicalEmrHeader.css";
import useUserType from "../../../service/getUserType";

const ClinicalEmrHeader = () => {
  const userType = useUserType();
  const location = useLocation();

  // ✅ Tabs configuration
  const tabs = [
    { path: "/clinicaldashboard", label: "Dashboard" },
    { path: "/labmodule", label: "Labs", count: 5 },
    { path: "/radiologymodule", label: "Radiology", count: 34 },
    { path: "/pathologymodule", label: "Pathology", count: 54 },
    { path: "/rdmodule", label: "RD", count: 54 },
    { path: "/telemedicinemodule", label: "TS", count: 75 }
  ];

  // ✅ Tabs hidden for patients (only visible for doctors/admins)
  const restrictedTabs = [
    { path: "/ipdmodule", label: "IPD", count: 89 },
    { path: "/opdmodule", label: "OPD", count: 89 },
    { path: "/emergencymodule", label: "Emergency", count: 89 },
    { path: "/handofftableemr", label: "Handoff", count: 89 },
    { path: "/mrmodule", label: "MR", count: 60 },

  ];

  return (
    <div className="custom-tabs-container px-4" style={{zIndex:"0"}}>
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
        {(userType === "doctor" || userType === "admin") && (
          restrictedTabs.map((tab) => (
            <li key={tab.path} className="custom-nav-item" role="presentation">
              <Link to={tab.path}>
                <button
                  className={`custom-nav-link ${location.pathname === tab.path ? "active" : ""}`}
                  type="button"
                  role="tab"
                >
                  {tab.label} <span className="custom-badge">{tab.count}</span>
                </button>
              </Link>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default ClinicalEmrHeader;
