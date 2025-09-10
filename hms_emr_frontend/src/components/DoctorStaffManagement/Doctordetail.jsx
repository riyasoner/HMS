import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiEdit, FiTrash2, FiEye, FiPlus, FiMinus } from "react-icons/fi"; // Import icons
import endpoints from "../../api/endPoints";
import useApi from "../../hooks/useApi";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";

const DoctorDetail = () => {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 7;
  const { get, del, post } = useApi();
  const userType = localStorage.getItem("userType");
  const [showModal, setShowModal] = useState(false);
  const [isFullDay, setIsFullDay] = useState(false);
  const [availableDoctors, setAvailableDoctors] = useState([]);
  const [unavailableDoctors, setUnavailableDoctors] = useState([]);

  const [unavailabilityData, setUnavailabilityData] = useState({
    unavailability_Date: "",
    startTime: "",
    endTime: "",
    reason: "",
  });

  useEffect(() => {
    fetchDoctors(search);
  }, [currentPage, search]);
  const handleFullDayToggle = () => {
    setIsFullDay(!isFullDay);
    if (!isFullDay) {
      setUnavailabilityData({ ...unavailabilityData, startTime: "", endTime: "" });
    }
  };

  const fetchDoctors = async (query = "") => {
    try {
      const endpoint =
        userType === "doctor"
          ? `${endpoints.getAvailabilityByDoctor}?search=${query}&page=${currentPage}&limit=${itemsPerPage}`
          : `${endpoints.getAvailabilityByHospital}?search=${query}&page=${currentPage}&limit=${itemsPerPage}`;

      const response = await get(endpoint);

      if (response.status) {
        const allDoctors = response.data || [];

        // Separate available and unavailable doctors
        const available = allDoctors.filter((doc) => doc.isAvailable);
        const unavailable = allDoctors.filter((doc) => !doc.isAvailable);

        setAvailableDoctors(available);
        setUnavailableDoctors(unavailable);
        setTotalPages(response.totalPages || 1);
      }
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };
  const handleSetUnavailable = () => {
    setShowModal(true);
  };
  const handleCloseModal = () => {
    setShowModal(false);
    setUnavailabilityData({ unavailability_Date: "", startTime: "", endTime: "", reason: "" });
    setIsFullDay(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = isFullDay
      ? { ...unavailabilityData, startTime: null, endTime: null }
      : unavailabilityData;

    try {
      const response = await post(endpoints.setUnavailability, payload);
      if (response.status) {
        alert("Unavailability set successfully!");
        fetchDoctors();
        handleCloseModal();
      } else {
        alert("Failed to set unavailability");
      }
    } catch (error) {
      console.error("Error setting unavailability:", error);
      alert("An error occurred. Please try again.");
    }
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleDelete = async (availabilityId) => {
   
    try {
      const res=await del(`${endpoints.deleteAvailability}/${availabilityId}`);
      fetchDoctors(search);
      toast.success(res.message||"Deleted Successfully")
    } catch (error) {
      console.error("Error deleting availability:", error);

      toast.error(error.message)
    }
  };

   const handleDeleteClick = (id) => {
      confirmAlert({
        title: "Confirm Deletion",
        message: "Are you sure you want to delete this department?",
        buttons: [
          {
            label: "Yes",
            onClick: () => handleDelete(id),
          },
          {
            label: "No",
          },
        ],
      });
    };

  const formatTime = (time) => {
    if (!time) return "";
    const [hour, minute] = time.split(":");
    let formattedHour = parseInt(hour, 10);
    const ampm = formattedHour >= 12 ? "PM" : "AM";
    formattedHour = formattedHour % 12 || 12;
    return `${formattedHour}:${minute} ${ampm}`;
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <div className="row mb-3">
          <div className="col-9">
            <h2 className="fw-bold">Doctor Availability</h2>
          </div>
          <div className="col-3 d-flex justify-content-end">
            {userType === "doctor" && (
              <div className="d-flex align-items-center gap-2">
                <Link to="/add_availability">
                  <button className="btn btn-primary btn-sm d-flex align-items-center">
                    <FiPlus className="me-1" /> Add Availability
                  </button>
                </Link>
                <button className="btn btn-danger btn-sm d-flex align-items-center" onClick={handleSetUnavailable}>
                  <FiMinus className="me-1" /> Set Unavailablity
                </button>
              </div>
            )}

          </div>
        </div>

        <div className="table-responsive">
          {/* Available Doctors Table */}
          <h4 className="fw-bold mt-3">Availablity </h4>
          <table className="table table-hover text-center">
            <thead>
              <tr>
                <th>Doctor Name</th>
                <th>Specialty</th>
                <th>Day</th>
                <th>Time Slot</th>
                <th>Slot Duration</th>
                <th>Available</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {availableDoctors.length > 0 ? (
                availableDoctors.map((doctor) => (
                  <tr key={doctor.availabilityId}>
                    <td>{doctor.fullName}</td>
                    <td>{doctor.specialization}</td>
                    <td>{doctor.dayOfWeek}</td>
                    <td>{formatTime(doctor.startTime)} - {formatTime(doctor.endTime)}</td>
                    <td>{doctor.slotDuration} minutes</td>
                    <td>{doctor.isAvailable == true ? "YES":"NO"} </td>

                    <td>
                      <Link to="/add_availability" state={{ availabilityId: doctor.availabilityId }}>
                        <button className="btn btn-warning btn-sm me-2">
                          <FiEdit />
                        </button>
                      </Link>
                      <button className="btn btn-danger btn-sm me-2" onClick={() => handleDeleteClick(doctor.availabilityId)}>
                        <FiTrash2 />
                      </button>
                      <Link to={`/doctor/${doctor.doctorId}`}>
                        <button className="btn btn-outline-success btn-sm">
                          <FiEye />
                        </button>
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">No availablity found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-responsive">
          {/* Unavailable Doctors Table */}
          <h4 className="fw-bold mt-3">Unavailablity </h4>
          <table className="table table-hover text-center">
            <thead>
              <tr>
                <th>Doctor Name</th>
                <th>Speciality</th>
                <th>Unavailable Date</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>Reason</th>
              </tr>
            </thead>
            <tbody>
              {unavailableDoctors.length > 0 ? (
                unavailableDoctors.map((doctor) => (
                  <tr key={doctor.availabilityId}>
                    <td>{doctor.fullName}</td>
                    <td>{doctor.specialization}</td>
                    <td>
                      {doctor.unavailability_Date
                        ? new Date(doctor.unavailability_Date).toLocaleDateString("en-US", {
                          month: "2-digit",
                          day: "2-digit",
                          year: "2-digit",
                        })
                        : ""}
                    </td>
                    <td>{doctor.startTime ? formatTime(doctor.startTime) : "Full Day"}</td>
                    <td>{doctor.endTime ? formatTime(doctor.endTime) : "Full Day"}</td>
                    <td>{doctor.reason}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">No unavailablity found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 0 && (
          <nav className="d-flex justify-content-center mt-4">
            <ul className="pagination">
              <li className="page-item">
                <button
                  className="page-link border-0 text-muted"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Prev
                </button>
              </li>
              {[...Array(totalPages)].map((_, index) => (
                <li className="page-item ms-1 me-1" key={index}>
                  <button
                    className={`page-link border-0 rounded-3 ${currentPage === index + 1 ? "text-white" : ""
                      }`}
                    onClick={() => handlePageChange(index + 1)}
                    style={{
                      backgroundColor: currentPage === index + 1 ? "#0096d4" : "#e0e0e0",
                    }}
                  >
                    {index + 1}
                  </button>
                </li>
              ))}
              <li className="page-item">
                <button
                  className="page-link border-0 text-muted"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        )}
      </div>
      {showModal && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Set Unavailability</h5>
                <button type="button" className="btn-close" onClick={handleCloseModal}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <label>Date</label>
                  <input type="date" name="unavailability_Date" className="form-control mb-2" value={unavailabilityData.unavailability_Date} onChange={(e) => setUnavailabilityData({ ...unavailabilityData, unavailability_Date: e.target.value })} required />

                  <div className="form-check">
                    <input type="checkbox" className="form-check-input" checked={isFullDay} onChange={handleFullDayToggle} />
                    <label className="form-check-label">Full Day Unavailability</label>
                  </div>

                  {!isFullDay && (
                    <>
                      <label>Start Time</label>
                      <input type="time" name="startTime" className="form-control mb-2" value={unavailabilityData.startTime} onChange={(e) => setUnavailabilityData({ ...unavailabilityData, startTime: e.target.value })} required />
                      <label>End Time</label>
                      <input type="time" name="endTime" className="form-control mb-2" value={unavailabilityData.endTime} onChange={(e) => setUnavailabilityData({ ...unavailabilityData, endTime: e.target.value })} required />
                    </>
                  )}

                  <label>Reason</label>
                  <textarea name="reason" className="form-control mb-2" value={unavailabilityData.reason} onChange={(e) => setUnavailabilityData({ ...unavailabilityData, reason: e.target.value })} required></textarea>

                  <button type="submit" className="btn btn-primary">Submit</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default DoctorDetail;
