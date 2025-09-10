import React, { useEffect, useState } from "react";
import Chart from "chart.js/auto";
import { Link, useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";

function Dashbord({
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
}) {
  const navigate = useNavigate();
  const [patientFlow, setPatientFlow] = useState(null)
  const [appointment, setAppoinment] = useState([])
  const [showAllAppointments, setShowAllAppointments] = useState(false);
  const [appointScheduled, setAppointScheduled] = useState([])
  const [bedSummary, setBedSummary] = useState({});
  const [dashboardSummary, setDashboardSummary] = useState({})
  const [patient, setPatient] = useState([])
  const [revenueTrends, setRevenueTrends] = useState({})


  const { get } = useApi()
  useEffect(() => {
    fetchPatientFlow();
    fetchAppointment();
    fetchBedSummary();
    fetchDashboardSummary();
    fetchPatient();
    fetchRevenue();


  }, [])



  const fetchBedSummary = async () => {
    try {
      const response = await get(`${endpoints.getBedSummary}`);
      setBedSummary(response.data);
    } catch (error) {
      console.log("Error Fetching Bed Summary", error);
    }
  };

  const fetchPatient = async () => {
    try {
      const response = await get(`${endpoints.getAllPatients}`);
      setPatient(response.data);
    } catch (error) {
      console.log("Error Fetching Patient", error);
    }
  };








  const fetchPatientFlow = async () => {
    try {
      const response = await get(endpoints.getWeeklyPatientFlow);
      setPatientFlow(response.data)
      console.log("Fetching Patient Flow", response.data)

    } catch (error) {
      console.log("Error Fetching Patient Flow", error)

    }
  }

  const fetchRevenue = async () => {
    try {
      const response = await get(endpoints.getRevenueTrends);
      setRevenueTrends(response.data)
      console.log("Fetching Revenue Trends", response.data)

    } catch (error) {
      console.log("Error Fetching Revenue Trends", error)

    }
  }

  const fetchAppointment = async () => {
    try {
      const response = await get(endpoints.getUpcomingAppointments);
      setAppoinment(response.data)
      console.log("Fetching Upcoming Appointment ", response.data)

    } catch (error) {
      console.log("Error Fetching Appointment Flow", error)

    }
  }

  const fetchDashboardSummary = async () => {
    try {
      const response = await get(endpoints.getDashboardSummary);
      setDashboardSummary(response)
      console.log("Fetching Dashboard summary ", response)

    } catch (error) {
      console.log("Error Fetching Dashboard Summary", error)

    }
  }

  const formatTime = (timeStr) => {
    if (!timeStr) return "";
    const [hour, minute] = timeStr.split(":");
    const hourNum = parseInt(hour);
    const ampm = hourNum >= 12 ? "PM" : "AM";
    const formattedHour = hourNum % 12 === 0 ? 12 : hourNum % 12;
    return `${formattedHour}:${minute} ${ampm}`;
  };



  // Quick Actions Configuration
  const quickActions = [
    {
      name: "Patient Management",
      icon: "fa-file-signature",
      path: "/registration",
      action: () => {
        onpatientManagementClick();
        navigate("/registration");
      },
    },
    {
      name: "Doctor and Staff Management",
      icon: "fa-user-md",
      path: "/doctorprofiles",
      action: () => {
        onDocterStaffManagementClick();
        navigate("/doctorprofiles");
      },
    },
    {
      name: "Clinical Management",
      icon: "fa-clinic-medical",
      path: "/clinicaldashboard",
      action: () => {
        onEMRClick();
        navigate("/clinicaldashboard");
      },
    },
    {
      name: "Laboratory and Diagnostic",
      icon: "fa-flask",
      path: "/testrequests",
      action: () => {
        onLaboandDiagClick();
        navigate("/testrequests");
      },
    },
    {
      name: "Pharmacy Management",
      icon: "fa-prescription-bottle-medical",
      path: "/inventorycontrol",
      action: () => {
        onPharmacyManagementClick();
        navigate("/inventorycontrol");
      },
    },
    {
      name: "Financial Management",
      icon: "fa-money-bill-trend-up",
      path: "/revenuedashboard",
      action: () => {
        onFinancialManagementClick();
        navigate("/revenuedashboard");
      },
    },
    {
      name: "Inventory & Management",
      icon: "fa-boxes-stacked",
      path: "/procurementdashboard",
      action: () => {
        onInventoryProcurementClick();
        navigate("/procurementdashboard");
      },
    },
    {
      name: "Administrative Management",
      icon: "fa-building-user",
      path: "/hrandpayroll",
      action: () => {
        onAdministrativeManagementClick();
        navigate("/hrandpayroll");
      },
    },
    {
      name: "Report & Analytics",
      icon: "fa-chart-line",
      path: "/realtimedashboard",
      action: () => {
        onReportAnalyticsClick();
        navigate("/realtimedashboard");
      },
    },
    {
      name: "Communication & Telemedicine",
      icon: "fa-video",
      path: "/patientcommunication",
      action: () => {
        onCommunicationTelemedicineClick();
        navigate("/patientcommunication");
      },
    },
  ];

  // Initialize charts
  useEffect(() => {
    const initializeCharts = () => {
      try {
        const activeUsersCtx = document
          .getElementById("activeUsersChart")
          ?.getContext("2d");
        if (activeUsersCtx && patientFlow) {
          new Chart(activeUsersCtx, {
            type: "line",
            data: {
              labels: patientFlow.map(item => item.day.slice(0, 3).toUpperCase()),
              datasets: [
                {
                  label: "Active Users",
                  data: patientFlow.map(item => item.count),
                  borderColor: "#007bff",
                  backgroundColor: "rgba(0, 123, 255, 0.2)",
                  fill: true,
                  pointBackgroundColor: "#007bff",
                  pointBorderColor: "#007bff",
                  pointHoverRadius: 8,
                  pointRadius: 5,
                  tension: 0.3,
                },
              ],
            },
            options: {
              responsive: true,
              plugins: {
                tooltip: {
                  enabled: true,
                  backgroundColor: "#333",
                  titleColor: "#fff",
                  bodyColor: "#fff",
                  displayColors: false,
                  callbacks: {
                    label: (tooltipItem) => tooltipItem.raw.toLocaleString(),
                  },
                },
                legend: { display: false },
              },
              scales: {
                y: {
                  beginAtZero: true,
                  grid: { display: true },
                  ticks: { color: "#999" },
                },
                x: { grid: { display: false }, ticks: { color: "#666" } },
              },
            },
          });
        }




        const revenueCtx = document
          .getElementById("revenueChart")
          ?.getContext("2d");

        if (revenueCtx) {
          const trendsData = revenueTrends?.data;

          const revenueLabels = trendsData?.length
            ? trendsData.map(item => {
              const [year, month] = item.month.split("-");
              const date = new Date(item.month + "-01");
              return date.toLocaleString("default", { month: "short", year: "2-digit" }); // e.g., Feb '25
            })
            : ["Feb '25", "Mar '25", "Apr '25", "May '25", "Jun '25", "Jul '25"];

          const revenueData = trendsData?.length
            ? trendsData.map(item => item.profit)
            : [599, 750, 980, 1200, 1100, 1050];

          new Chart(revenueCtx, {
            type: "bar",
            data: {
              labels: revenueLabels,
              datasets: [
                {
                  label: "Profit (₹)",
                  data: revenueData,
                  backgroundColor: revenueData.map((_, i) =>
                    i === revenueData.length - 1 ? "#962dff" : "#f0e5fc"
                  ),
                  borderRadius: 5,
                },
              ],
            },
            options: {
              responsive: true,
              plugins: {
                tooltip: {
                  enabled: true,
                  backgroundColor: "#1E1E2D",
                  titleColor: "#FFFFFF",
                  bodyColor: "#FFFFFF",
                  displayColors: false,
                  callbacks: {
                    label: (tooltipItem) => `₹ ${tooltipItem.raw.toLocaleString()}`,
                  },
                },
                legend: { display: false },
              },
              scales: {
                y: {
                  beginAtZero: true,
                  grid: { display: true },
                  ticks: { color: "#999", callback: (val) => `₹${val}` },
                },
                x: { grid: { display: false }, ticks: { color: "#666" } },
              },
            },
          });
        }

      } catch (error) {
        console.error("Error initializing charts:", error);
      }
    };

    const timer = setTimeout(initializeCharts, 100);
    return () => clearTimeout(timer);
  }, [patientFlow,revenueTrends]);

  return (
    <div className="container mt-4">
      {/* Top Stats */}
      <div className="row">
        <div className="col-md-10">
          <div className="header d-flex justify-content-between">
            <h1 style={{ fontWeight: 700 }}>Dashboard</h1>
          </div>
        </div>
        <div className="col-md-2 col-6">
          <input
            className="form-control me-2 border-secondary"
            type="search"
            placeholder="Search..."
            aria-label="Search"
          />
        </div>
      </div>
      <div className="row mt-4">
        <div className="col-md-3 mt-2">
          <div className="icon-card ps-5 d-flex h-100">
            <div className="icon d-flex align-items-center">
              <span>
                <i className="fa-solid fa-hospital-user patient-icon" />
              </span>
            </div>
            <div className="text ps-4 d-flex flex-column justify-content-center">
              <h5 className="fw-semibold">{dashboardSummary?.totalPatients || 0}</h5>
              <p>Total Patients</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mt-2">
          <div className="icon-card ps-5 d-flex">
            <div className="icon d-flex align-items-center">
              <span>
                <i className="fa-solid fa-calendar-minus patient-icon" />
              </span>
            </div>
            <div className="text ps-4">
              <h5 className="fw-semibold mt-2">{dashboardSummary?.
                totalAppointments
                || 0}</h5>
              <p>Appointments Scheduled</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mt-2">
          <div className="icon-card ps-5 d-flex h-100">
            <div className="icon d-flex align-items-center">
              <span>
                <i className="fa-solid fa-circle-dollar-to-slot patient-icon" />
              </span>
            </div>
            <div className="text ps-4 d-flex flex-column justify-content-center">
              <h5 className="fw-semibold">{dashboardSummary?.revenueGenerated
                || 0}</h5>
              <p>Revenue Generated</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mt-2">
          <div className="icon-card ps-5 d-flex h-100">
            <div className="icon d-flex align-items-center">
              <span>
                <i className="fa-solid fa-bed patient-icon" />
              </span>
            </div>
            <div className="text ps-4 d-flex flex-column justify-content-center">
              <h5 className="fw-semibold">{dashboardSummary?.bed || 0}</h5>
              <p>Available Beds</p>
            </div>
          </div>
        </div>
      </div>{" "}
      <div className="row mt-5 mb-5">
        <div className="col-md-6 mt-3">
          <h5 className="fw-bold mb-3">Patient Flow Chart</h5>
          <div className="card dashboard-card shadow-sm h-100 border-0">
            <div className="row align-items-center">
              <div className="col-md-8">
                <h6 className="text-muted">Active users</h6>
                <h5 className="fw-bold">6,345</h5>
              </div>
              <div className="col-md-4 text-end percentage-change">
                <span> 1.3% </span>
                <span className="text-muted"> VS LAST WEEK</span>
              </div>
            </div>
            <hr />
            <div className="dashboard-chart-container mt-3">
              <canvas id="activeUsersChart" />
            </div>
          </div>
        </div>
        <div className="col-md-6 mt-3">
          <h5 className="fw-bold mb-3">Revenue Trends</h5>
          <div className="card dashboard-card shadow-sm h-100 border-0">
            <div className="row align-items-center">
              <div className="col-md-8">
                <h6 className="text-muted">Activity </h6>
                <h5 className="fw-bold mb-4">Average views</h5>
              </div>
              <div className="col-md-4 text-end percentage-change">
                <select
                  className="form-select rounded-pill ps-5"
                  aria-label="Default select example"
                  style={{ backgroundColor: "#f8f8ff", border: "none" }}
                >
                  <option selected="">Weekly</option>
                  <option value={1}>One</option>
                  <option value={2}>Two</option>
                  <option value={3}>Three</option>
                </select>
              </div>
              <hr />
            </div>
            <canvas id="revenueChart" />
          </div>
        </div>
      </div>
      {/* Resource Utilization & Quick Actions */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="row">
            <div className="col-md-12 mt-4 mb-3">
              <h5 className="fw-bold mb-3">Resource Utilization</h5>
            </div>
            <div className="col-md-12 mb-3">
              <div className="card dashboard-card border-0">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5>Upcoming appointments</h5>
                  {appointment.length > 5 && (
                    <button
                      type="button"
                      className="btn btn-link p-0 text-decoration-none text-dark"
                      onClick={() => setShowAllAppointments(!showAllAppointments)}
                    >
                      <u>{showAllAppointments ? "Show Less" : "View All"}</u>
                    </button>
                  )}


                </div>

                <ul className="list-group list-group-flush">
                  {appointment.length > 0 ? (
                    (showAllAppointments ? appointment : appointment.slice(0, 5)).map((appt, index) => (
                      <li key={index} className="list-group-item d-flex align-items-center">
                        <img
                          src={`https://i.ibb.co/5XHhfNfW/Ellipse-5.png`}
                          className="rounded-circle me-3"
                          alt="user"
                        />
                        <div className="flex-grow-1">
                          <strong>{appt.purposeOfVisit || "General Visit"}</strong>
                          <div className="text-muted">{appt.notes || "No Notes"}</div>
                        </div>
                        <span className="text-muted">
                          <i className="fa-regular fa-clock pe-1" />
                          {formatTime(appt.appointmentStartTime)} - {formatTime(appt.appointmentEndTime)}
                        </span>
                      </li>
                    ))

                  ) : (
                    <li className="list-group-item text-center text-muted">No upcoming appointments</li>
                  )}
                </ul>
              </div>
            </div>

            <div className="col-md-12">
              <div className="card dashboard-card border-0" style={{ backgroundColor: "#efefeb" }}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5>New patient registrations</h5>
                  <Link to={"/patientprofiles"} className="text-decoration-none text-dark">
                    <u>View all</u>
                  </Link>
                </div>
                <ul className="list-group list-group-flush">
                  {patient?.slice(0, 5).map((p, index) => (
                    <li
                      key={p.id}
                      className="list-group-item d-flex align-items-center"
                      style={{ backgroundColor: "#efefeb" }}
                    >
                      <img
                        src={`https://i.ibb.co/TMjNpTNG/Ellipse-5-${index + 5}.png`}
                        className="rounded-circle me-3"
                        alt={p.fullName}
                      />
                      <div className="flex-grow-1">
                        <strong>{p.fullName}</strong>
                        <div className="text-muted">
                          {new Date(p.createdAt).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "long",
                            year: "numeric"
                          })}
                        </div>
                      </div>
                      <span className="text-muted">
                        <i className="fa-solid fa-chevron-right"
                          onClick={() => { navigate("/patientprofiles") }} />
                      </span>
                    </li>
                  ))}
                  {patient?.length === 0 && (
                    <li className="list-group-item" style={{ backgroundColor: "#efefeb" }}>
                      No patients found
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          {/* Quick Actions */}
          <div className="row">
            <div className="col-md-12 mt-4 mb-3">
              <h5 className="fw-bold mb-3">Quick Actions</h5>
              <div className="row">
                {quickActions.map((item, index) => (
                  <div className="col-md-6 mt-4" key={index}>
                    <div
                      className="d-flex justify-content-between align-items-center mt-2 p-3 border rounded bg-white shadow-sm"
                      onClick={item.action}
                      style={{
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow =
                          "0 4px 8px rgba(0,0,0,0.1)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow =
                          "0 1px 3px rgba(0,0,0,0.1)";
                      }}
                    >
                      <div className="d-flex align-items-center w-100">
                        <span
                          className="icon-container"
                          style={{ width: "40px", textAlign: "center" }}
                        >
                          <i
                            className={`fa-solid ${item.icon} quick-icon text-dark`}

                          />
                        </span>
                        <span className="ms-3 mb-0 text-dark fw-bold">
                          {item.name}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Dashbord.propTypes = {
  onEMRClick: PropTypes.func.isRequired,
  onpatientManagementClick: PropTypes.func.isRequired,
  onLaboandDiagClick: PropTypes.func.isRequired,
  onPharmacyManagementClick: PropTypes.func.isRequired,
  onFinancialManagementClick: PropTypes.func.isRequired,
  onCommunicationTelemedicineClick: PropTypes.func.isRequired,
  onInventoryProcurementClick: PropTypes.func.isRequired,
  onAdministrativeManagementClick: PropTypes.func.isRequired,
  onReportAnalyticsClick: PropTypes.func.isRequired,
  onDocterStaffManagementClick: PropTypes.func.isRequired,
};

export default Dashbord;
