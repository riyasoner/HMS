import React from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const Navbar = ({ toggleSidebar, onBack, resetSidebars }) => {
  const userType = localStorage.getItem("userType");

  const handleLogoClick = () => {
    resetSidebars && resetSidebars();
    onBack && onBack();
  };
  const userId = localStorage.getItem("userId")

  // Function to get user type label
  const getUserTypeLabel = () => {
    if (userType === "doctor") return "Dr.";
    if (userType === "patient") return "Patient";
    if (userType === "admin") return "Admin";
    if (userType === "lab") return "Lab";
    if (userType === "pharmacist") return "Pharmacist"
    return ""; // Default fallback
  };


  return (
    <nav className="navbar navbar-light">
      <div className="container-fluid nav-conte">
        <div className="nav-content">
          <div className="nav-bran">
            <Link
              to={userType === "doctor" || userType === "patient" ? "/clinicaldashboard" : "/dashboard"}
              className="nav-brand"
              onClick={handleLogoClick}
            >
              Logo
            </Link>
            <div className="nav-taggle-icon">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  toggleSidebar();
                }}
              >
                <i className="fa fa-bars" aria-hidden="true"></i>
              </a>
            </div>
          </div>
          <div className="nav-main-icon">
            <a className="bell-icon" href="#">
              <i className="fa-regular fa-bell"></i>
            </a>
            <div className="dropdown profile-elemen">
              <div
                className="me-2 fw-bold p-1 rounded-4 profile d-flex align-items-center"
                style={{ cursor: "pointer" }}
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <div className="profile-element">
                  <div className="avatar online">
                    <i className="fa-solid user-icon fa-circle-user"></i>
                    <span className="text-white ms-2">{getUserTypeLabel()}</span>
                  </div>
                </div>
              </div>
              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <Link className="dropdown-item" to={`/profile/${userId}`}>
                    Update Profile
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to={`/changepassword/${userId}`}>
                    Change Password
                  </Link>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
                  <Link
                    className="dropdown-item"
                    to="/"
                    onClick={() => {
                      localStorage.removeItem("authToken");
                      localStorage.removeItem("refresh_token");
                      localStorage.removeItem("userType");
                      localStorage.removeItem("userId");
                    }}
                  >
                    Logout
                  </Link>
                </li>

              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Add PropTypes validation
Navbar.propTypes = {
  toggleSidebar: PropTypes.func.isRequired,
  onBack: PropTypes.func,
  resetSidebars: PropTypes.func,
};

export default Navbar;
