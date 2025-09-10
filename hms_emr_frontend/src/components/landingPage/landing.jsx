import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // For navigation
import medicalLogo from "./medical.png";
import hospitalBg from "./hospital.jpg";
import appointmentIcon from "./medical-appointment.png";
import doctorIcon from "./doctor.png";
import hospitalIcon from "./hospital-building.png";
import OutAppointment from "./OutsiderAppointment";

const LandingPage = () => {
  const navigate = useNavigate();
  const [showAppointment, setShowAppointment] = useState(false); // Show Appointment Component

  // Prevent Scroll When Appointment Component is Open
  useEffect(() => {
    sessionStorage.removeItem('isOpenSidebar');
    if (showAppointment) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }

    // Cleanup on unmount
    return () => document.body.classList.remove("no-scroll");
  }, [showAppointment]);

  // Close modal when pressing ESC
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowAppointment(false);
      }
    };

    if (showAppointment) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showAppointment]);

  return (
    <div className="container-fluid">
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark navbar-expand-lg fixed-top">
        <div className="container">
          <a className="navbar-brand" href="#" aria-label="Medical Home">
            <img src={medicalLogo} alt="Logo" width="40" height="40" loading="lazy" />
          </a>
          <button className="btn btn-light" onClick={() => navigate("/login")}>
            Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="container-fluid text-white"
        style={{
          backgroundImage: `url(${hospitalBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          width: "99vw",
          height: "86vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "50px 20px",
          color: "#f8f9fa", // Light grey text color
          marginLeft:"-320px"
        }}
      >
        <div className="container">
          <p className="fs-5 fw-bold" style={{color:"blue"}}>CARING FOR LIFE</p>
          <h1 className="fw-bold display-4"style={{color:"blue"}}>Leading the Way in Medical Excellence</h1>
          <p className="lead" style={{color:"blue"}}>
            Experience world-class healthcare with cutting-edge technology and compassionate care.
            Your health is our priority, ensuring excellence in every treatment.
          </p>

          {/* Buttons Section */}
          <div className="d-flex justify-content-center gap-4 mt-4">
            <button
              className="btn btn-outline-light bg-dark d-flex align-items-center p-3"
              onClick={() => setShowAppointment(true)} // Render Appointment Component
              aria-label="Book an appointment"
            >
              <img
                src={appointmentIcon}
                alt="Book"
                width="30"
                height="30"
                className="me-2"
                loading="lazy"
              />
              Book an Appointment
            </button>
            {/* <button
              className="btn btn-outline-light d-flex align-items-center p-3"
              aria-label="Register as a doctor"
            >
              <img
                src={doctorIcon}
                alt="Doctor"
                width="30"
                height="30"
                className="me-2"
                loading="lazy"
              />
              Register as Doctor
            </button>
            <button
              className="btn btn-outline-light d-flex align-items-center p-3"
              aria-label="View all hospitals"
            >
              <img
                src={hospitalIcon}
                alt="Hospital"
                width="30"
                height="30"
                className="me-2"
                loading="lazy"
              />
              View all Hospitals
            </button> */}
          </div>
        </div>
      </section>

      {/* Show Appointment Component */}
      {showAppointment && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ background: "rgba(0, 0, 0, 0.7)", zIndex: 1050 }}
        >
          <OutAppointment onClose={() => setShowAppointment(false)} />
        </div>
      )}
    </div>
  );
};

export default LandingPage;
