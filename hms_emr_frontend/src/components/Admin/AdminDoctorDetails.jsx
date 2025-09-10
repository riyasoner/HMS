import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiEdit, FiTrash2, FiEye, FiPlus, FiMinus } from "react-icons/fi"; // Import icons
import { FaSearch } from "react-icons/fa";
import endpoints from "../../api/endPoints";
import useApi from "../../hooks/useApi";
import { toast } from "react-toastify";
import './AdminDoctorDetails.css'
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import CustomLoader from '../Loader/Loader'
import { confirmAlert } from "react-confirm-alert";
const renderTooltip = (message) => (
    <Tooltip id={`tooltip-${message.toLowerCase().replace(/\s/g, "-")}`}>
        {message}
    </Tooltip>
);

const AdminDoctorDetail = () => {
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
    const [docorId, setDoctorId] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [unavailabilityData, setUnavailabilityData] = useState({
        doctorId: '',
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
            !query && setIsLoading(true)
            const endpoint = `${endpoints.allAvailabilityDoctorByAdmin}?search=${query}&page=${currentPage}&limit=${itemsPerPage}`;
            const response = await get(endpoint);
            if (response.status) {
                const allDoctors = response.data || [];
                const available = allDoctors.filter((doc) => doc.isAvailable);
                const unavailable = allDoctors.filter((doc) => !doc.isAvailable);
                setAvailableDoctors(available);
                setUnavailableDoctors(unavailable);
                setTotalPages(response.totalPages || 1);
            }
        } catch (error) {
            console.log('error', error)
            console.error("Error fetching doctors:", error);
            if (error.message === "No doctors found in this hospital.") {
                setAvailableDoctors([]);
                setUnavailableDoctors([]);
            }

        }
        finally {
            setIsLoading(false)
        }
    };
    const handleSetUnavailable = (doctorId) => {
        setDoctorId(doctorId)
        setShowModal(true);
    };
    const handleCloseModal = () => {
        setShowModal(false);
        setUnavailabilityData({ unavailability_Date: "", startTime: "", endTime: "", reason: "" });
        setIsFullDay(false);
        setDoctorId(null)
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = isFullDay
            ? { ...unavailabilityData, startTime: null, endTime: null, doctorId: docorId }
            : { ...unavailabilityData, doctorId: docorId };

        try {
            const response = await post(endpoints.setUnavailability, payload);
            if (response.status) {
                toast.success('Unavailability set successfully!!!')
                fetchDoctors();
                handleCloseModal();
            } else {
                toast.error('Failed to set unavailability!!!')

            }
        } catch (error) {
            toast.error('An error occurred. Please try again.!!!')
            console.error("Error setting unavailability:", error);
        }
    };

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    const handleSearch = (e) => {
        const { value } = e.target;
        setSearch(value);
        fetchDoctors(value);
    }

    const handleDelete = async (availabilityId) => {
      
        try {
            const response = await del(`${endpoints.deleteAvailability}/${availabilityId}`);
            console.log('response --:', response)
           setAvailableDoctors((prev)=>prev.filter((prop)=>prop.id!==availabilityId));
            toast.success(response.message)
            fetchDoctors(search);
        } catch (error) {
            console.error("Error deleting availability:", error);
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

    const handleSearchClick = () => {
        fetchDoctors(value);
    }


    if (isLoading) return <CustomLoader />

    return (
        <div className="container p-4">
            <div className="bg-white p-4 rounded-3">
                <div className="d-flex justify-content-between mb-3">
                    <div className="div">
                        <h2 className="fw-bold">Doctor Availability</h2>
                    </div>
                    <div className="div">
                        <div className="search-field">
                            <div className="search-box-section">
                                <input class="search-input" autocomplete="off" type="search" placeholder="&nbsp;Search here" onChange={handleSearch} name="search" value={search}></input>
                                <button onClick={handleSearchClick} class="search-btn"><FaSearch /></button>
                            </div>
                        </div>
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
                                        <td>
                                            {/* <Link to="/admin/edit-availability" state={{ availabilityId: doctor.availabilityId }}>
                                                <button className="btn btn-warning btn-sm me-2">
                                                    <FiEdit />
                                                </button>
                                            </Link> */}
                                            <OverlayTrigger placement="top" overlay={renderTooltip("Edit Availability")}>
                                                <Link to="/admin/edit-availability" state={{ availabilityId: doctor.availabilityId }}>
                                                    <button className="btn btn-warning btn-sm me-2">
                                                        <FiEdit />
                                                    </button>
                                                </Link>
                                            </OverlayTrigger>

                                            {/* <button className="btn btn-danger btn-sm me-2" onClick={() => handleDelete(doctor.availabilityId)}>
                                                <FiTrash2 />
                                            </button>
                                            <Link to={`/doctor/${doctor.doctorId}`}>
                                                <button className="btn btn-outline-success btn-sm">
                                                    <FiEye />
                                                </button>
                                            </Link>

                                            <button className="ms-2 btn btn-danger btn-sm " onClick={() => handleSetUnavailable(doctor.doctorId)}>
                                                <FiMinus className="" />
                                            </button> */}
                                            <OverlayTrigger placement="top" overlay={renderTooltip("Delete Availability")}>
                                                <button className="btn btn-danger btn-sm me-2" onClick={() => handleDeleteClick(doctor.availabilityId)}>
                                                    <FiTrash2 />
                                                </button>
                                            </OverlayTrigger>

                                            <OverlayTrigger placement="top" overlay={renderTooltip("View Availability")}>
                                                <Link to={`/doctor/${doctor.doctorId}`}>
                                                    <button className="btn btn-outline-success btn-sm">
                                                        <FiEye />
                                                    </button>
                                                </Link>
                                            </OverlayTrigger>

                                            <OverlayTrigger placement="top" overlay={renderTooltip("Set Un-Availability")}>
                                                <button className="ms-2 btn btn-danger btn-sm" onClick={() => handleSetUnavailable(doctor.doctorId)}>
                                                    <FiMinus />
                                                </button>
                                            </OverlayTrigger>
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

export default AdminDoctorDetail;
