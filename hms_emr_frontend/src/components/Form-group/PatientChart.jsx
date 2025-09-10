import { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { IoArrowBack } from "react-icons/io5";

const PatientChart = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showModal, setShowModal] = useState(false); // State to control modal visibility
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // State to control sidebar visibility

  const toggleExpand = () => setIsExpanded(!isExpanded);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const timeLineData = [
    {
      id: 1,
      patientName: "John Doe",
      problem: "Fever and cold",
      date: "2024-02-02",
      doctor: "Dr. Smith",
    },
    {
      id: 2,
      patientName: "Jane Smith",
      problem: "Back pain",
      date: "2024-02-05",
      doctor: "Dr. Williams",
    },
    {
      id: 3,
      patientName: "Michael Johnson",
      problem: "High blood pressure",
      date: "2024-02-07",
      doctor: "Dr. Brown",
    },
    {
      id: 4,
      patientName: "Emily Davis",
      problem: "Allergy reaction",
      date: "2024-02-10",
      doctor: "Dr. Garcia",
    },
  ];

  const handleDataClick = (patient) => {
    setSelectedPatient(patient);
    setShowModal(true); // Show modal when a date is clicked
  };

  const navigationTabs = [
    "Overview",
    "History",
    "Medications",
    "Lab Result",
    "Imaging",
    "Referrals & Scan",
  ];

  return (
    <div className="container p-2 p-md-4">
      <div className="bg-white p-2 p-md-4 rounded-3 card border">
        {/* Header Section */}
        <div className="d-flex flex-wrap justify-content-between align-items-center p-2 gap-2">
          <div className="row w-100">
            <div className="col-md-10">
              <h2 className="fw-bold fs-5">Patient Details</h2>
              <small className="text-muted">Home / Patient Details</small>
            </div>
            <div className="col-md-2 text-end">
              <button
                className="btn btn-outline-dark w-100 border"
                aria-label="Go back"
              >
                <IoArrowBack /> Back
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="overflow-auto w-100 mt-3 d-flex justify-content-center mt-md-0 text-center pb-3">
            <ul className="d-flex p-3 align-items-center gap-2">
              {navigationTabs.map((item, index) => (
                <li key={index}>
                  <button
                    href="#"
                    className="btn btn-light border-dark rounded-5"
                    style={{ width: 150 }}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Content Layout */}
        <div className="row g-4 mt-4">
          {/* Timeline Section */}
          <div className="col-md-6 bg-light p-3 card border">
            <h3 className="fw-bold fs-4">Past Visits</h3>
            <div className="d-flex flex-nowrap align-items-center gap-2 overflow-auto mt-3">
              {timeLineData.map((item) => (
                <div
                  key={item.id}
                  className="border px-3 py-1 rounded border-dark hover-bg-warning text-nowrap"
                >
                  <button
                    onClick={() => handleDataClick(item)}
                    className="text-dark text-decoration-none bg-transparent border-0"
                    aria-label={`View details for ${item.date}`}
                  >
                    {item.date}
                  </button>
                </div>
              ))}
            </div>
            <div className="card shadow p-3 m-3 m-md-5 rounded border">
              <h3 className="fs-5">No Data</h3>
              <p>This is Patient Chat</p>
              <button className="btn btn-light border">Submit</button>
            </div>
          </div>

          {/* Visit Details Section */}
          <div className="col-md-6 ">
            {!isExpanded ? (
              <div className="card bg-light h-100 d-flex align-items-end p-4 border">
                <button
                  onClick={toggleExpand}
                  className="btn btn-dark w-md-50 mb-3 border"
                  aria-label="Open today's visit details"
                >
                  Open Today's Visit Detail View
                </button>
              </div>
            ) : (
              <div className="bg-light rounded p-3 d-flex flex-column card h-100 border">
                <div className="d-flex justify-content-between align-items-end">
                  <h3 className="fw-bold text-decoration-underline">
                    Today's Visit Detail View
                  </h3>
                  <button
                    onClick={toggleExpand}
                    className="p-1 rounded hover-bg-gray border"
                    aria-label="Close details"
                  >
                    <RxCross2 />
                  </button>
                </div>

                {/* Display Selected Patient Details */}
                {selectedPatient ? (
                  <>
                    <p className="mt-2">
                      <span className="fw-semibold">Patient Name:</span>{" "}
                      {selectedPatient.patientName}
                    </p>
                    <p className="mt-2">
                      <span className="fw-semibold">Problem:</span>{" "}
                      {selectedPatient.problem}
                    </p>
                    <p className="mt-2">
                      <span className="fw-semibold">Doctor:</span>{" "}
                      {selectedPatient.doctor}
                    </p>
                  </>
                ) : (
                  <p className="mt-2">
                    <span className="fw-semibold">Purpose of Visit:</span>{" "}
                    Routine checkup
                  </p>
                )}
                <p className="mt-2">All the details...</p>
              </div>
            )}
          </div>
        </div>

        {/* Modal for Patient Details */}
        {showModal && (
          <div
            className="modal-backdrop"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1000,
            }}
          >
            <div
              className="modal-content bg-light ms-5 p-4 rounded shadow border"
              style={{ width: "70%", maxWidth: "350px" }}
            >
              <div className="d-flex justify-content-between align-items-center">
                <h3 className="fw-bold">Patient Details</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="btn btn-close border"
                  aria-label="Close modal"
                ></button>
              </div>
              {selectedPatient && (
                <>
                  <p className="mt-2">
                    <span className="fw-semibold">Patient Name:</span>{" "}
                    {selectedPatient.patientName}
                  </p>
                  <p className="mt-2">
                    <span className="fw-semibold">Problem:</span>{" "}
                    {selectedPatient.problem}
                  </p>
                  <p className="mt-2">
                    <span className="fw-semibold">Doctor:</span>{" "}
                    {selectedPatient.doctor}
                  </p>
                  <p className="mt-2">
                    <span className="fw-semibold">Date:</span>{" "}
                    {selectedPatient.date}
                  </p>
                </>
              )}
              <button
                onClick={() => setShowModal(false)}
                className="btn btn-dark w-100 mt-3 border"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientChart;
