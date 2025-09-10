import React, { useState, useEffect } from "react";
import endpoints from "../../api/endPoints";
import useApi from "../../hooks/useApi";
import moment from "moment";
import { toast, ToastContainer } from "react-toastify";
import { FaCheckCircle, FaTimesCircle, FaEdit, FaCheck, FaTrash } from "react-icons/fa";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Card from "react-bootstrap/Card";
import { useNavigate, useParams } from "react-router-dom";
import CustomLoader from "../Loader/Loader";
import EmptyPage from "../EmptyPage/EmptyPage";
import { confirmAlert } from "react-confirm-alert";

const Tappoinment = () => {
    const [appointments, setAppointments] = useState([]);
    const [filteredAppointments, setFilteredAppointments] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [newDate, setNewDate] = useState("");
    const [newStartTime, setNewStartTime] = useState("");
    const [newEndTime, setNewEndTime] = useState("");
    const { get, patch, del } = useApi();
    const [processingId, setProcessingId] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [appointmentsPerPage] = useState(5);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate()


    useEffect(() => {

        fetchAppointments();
    }, []);

    useEffect(() => {
        filterAppointments();
    }, [searchQuery, statusFilter, appointments]);

    const fetchAppointments = async () => {
        try {
            setLoading(true)
            const response = await get(`${endpoints.getTeleApponmentByAdmin}`);
            setAppointments(response.data || []);
        } catch (err) {
            console.log('err-------:', err)
            if (err.message === '"No appointments found for this doctor"') {
                setAppointments(response.data || []);
            }
        }
        finally {
            setLoading(false)
        }
    };

    const filterAppointments = () => {
        let filtered = appointments.filter((appt) =>
            (appt.patient?.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                appt.purposeOfVisit.toLowerCase().includes(searchQuery.toLowerCase())) &&
            (statusFilter === "" || appt.status === statusFilter)
        );
        setFilteredAppointments(filtered);
    };
    const handleStatusUpdate = async (appointmentId, newStatus) => {
        let confirmationMessage = "";

        switch (newStatus) {
            case "confirmed":
                confirmationMessage = "Are you sure you want to confirm this appointment?";
                break;
            case "completed":
                confirmationMessage = "Are you sure you want to mark this appointment as completed?";
                break;
            case "canceled":
                confirmationMessage = "Are you sure you want to cancel this appointment?";
                break;
            default:
                return;
        }

        if (!window.confirm(confirmationMessage)) return;

        setProcessingId(appointmentId);

        try {
            await patch(`${endpoints.updateTeleAppointmentStatus}/${appointmentId}`, { status: newStatus });

            setAppointments((prev) =>
                prev.map((appt) =>
                    appt.id === appointmentId ? { ...appt, status: newStatus } : appt
                )
            );

            toast.success(`Appointment successfully ${newStatus}!`);
        } catch (err) {
            console.error("Error updating appointment:", err);
            toast.error("Failed to update appointment status. Please try again.");
        } finally {
            setProcessingId(null);
        }
    };
    const indexOfLastAppointment = currentPage * appointmentsPerPage;
    const indexOfFirstAppointment = indexOfLastAppointment - appointmentsPerPage;
    const currentAppointments = filteredAppointments.slice(indexOfFirstAppointment, indexOfLastAppointment);

    const totalPages = Math.ceil(filteredAppointments.length / appointmentsPerPage);

    const nextPage = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const prevPage = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };




    const handleRescheduleClick = (appointment) => {
        setSelectedAppointment(appointment);
        setNewDate(appointment.appointmentDate);
        setNewStartTime(appointment.appointmentStartTime);
        setNewEndTime(appointment.appointmentEndTime);
        setShowModal(true);
    };

    const handleRescheduleSubmit = async () => {
        if (!newDate || !newStartTime || !newEndTime) {
            toast.error("Please fill all fields.");
            return;
        }

        try {
            await patch(`${endpoints.rescheduleAppointment}/${selectedAppointment.id}`, {
                appointmentDate: newDate,
                startTime: newStartTime,
                endTime: newEndTime,
            });

            setAppointments((prev) =>
                prev.map((appt) =>
                    appt.id === selectedAppointment.id
                        ? { ...appt, appointmentDate: newDate, appointmentStartTime: newStartTime, appointmentEndTime: newEndTime }
                        : appt
                )
            );

            toast.success("Appointment rescheduled successfully!");
            setShowModal(false);
        } catch (err) {
            toast.error(err.message || "Failed to reschedule appointment.");
        }
    };
    if (loading) return <CustomLoader />
    if (error) return <p className="text-danger text-center">{error}</p>;
    if (appointments.length === 0) return <div className="text-muted text-center"><EmptyPage /></div>;

    const getStatusBadgeClass = (status) => {
        switch (status) {
            case "completed":
                return "bg-success";
            case "upcoming":
                return "bg-warning";
            case "canceled":
                return "bg-secondary";
            default:
                return "bg-primary";
        }
    };
    const deleteAppoinment = async (id) => {
        try {
            const res = await del(`${endpoints.deleteAppointment}/${id}`);
            toast.success(res.message);
            setsetAppointments((prev) => prev.filter((item) => item.id !== id));
        } catch (error) {
            toast.error(error.message);
        }
    };

    const handleDeleteClick = (id) => {
        confirmAlert({
            title: "Confirm Deletion",
            message: "Are you sure you want to delete this department?",
            buttons: [
                {
                    label: "Yes",
                    onClick: () => deleteAppoinment(id),
                },
                {
                    label: "No",
                },
            ],
        });
    };

    return (
        <Card className="p-4 m-3 shadow">
            <div className="d-flex justify-content-end mb-3">
                <button className="btn btn-primary" onClick={() => {
                    navigate("/addscheduled")
                }}>Add Appoinment</button>
            </div>
            <div className="container mt-4">

                <h3>Scheduled Appointments</h3>

                <div className="d-flex justify-content-between mb-3">
                    <input
                        type="text"
                        className="form-control w-50"
                        placeholder="Search by patient name or purpose..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />

                    <select
                        className="form-select w-25"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="">All Status</option>
                        <option value="upcoming">Upcoming</option>
                        <option value="completed">Completed</option>
                        <option value="canceled">Canceled</option>
                    </select>
                </div>

                <table className="table table-striped mt-3">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Patient Name</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Status</th>
                            <th>Actions</th>
                            <th>Reschedule</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAppointments.map((appointment, index) => (
                            <tr key={appointment.id}>
                                <td>{index + 1}</td>
                                <td>{appointment.patient?.fullName || "N/A"}</td>
                                <td>{moment(appointment.appointmentDate).format("DD MMM, YYYY")}</td>
                                <td>
                                    {moment(appointment.appointmentStartTime, "HH:mm:ss").format("hh:mm A")} - {moment(appointment.appointmentEndTime, "HH:mm:ss").format("hh:mm A")}
                                </td>
                                <td>
                                    <span className={`badge ${getStatusBadgeClass(appointment.status)}`}>
                                        {appointment.status}
                                    </span>
                                </td>
                                <td>
                                    <>
                                        <FaCheck
                                            className="text-primary mx-2"
                                            size={22}
                                            style={{ cursor: "pointer" }}
                                            title="Confirm Appointment"
                                            onClick={() => handleStatusUpdate(appointment.id, "confirmed")}
                                        />
                                        <FaCheckCircle
                                            className="text-success mx-2"
                                            size={22}
                                            style={{ cursor: "pointer" }}
                                            title="Mark as Completed"
                                            onClick={() => handleStatusUpdate(appointment.id, "completed")}
                                        />
                                        <FaTimesCircle
                                            className="text-danger"
                                            size={22}
                                            style={{ cursor: "pointer" }}
                                            title="Cancel Appointment"
                                            onClick={() => handleStatusUpdate(appointment.id, "canceled")}
                                        />
                                    </>

                                </td>


                                <td>

                                    <FaEdit className="text-primary mx-2" size={22} onClick={() => handleRescheduleClick(appointment)} title="Reschedule" />
                                </td>
                                <td>
                                    <FaTrash
                                        className="text-danger mx-2"
                                        size={22}
                                        onClick={() => handleDeleteClick(appointment.id)}
                                        title="Delete"
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Reschedule Modal */}
                <Modal show={showModal} onHide={() => setShowModal(false)}>
                    <Modal.Header closeButton>
                        <Modal.Title>Reschedule Appointment</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Form>
                            <Form.Group className="mb-3">
                                <Form.Label>New Date</Form.Label>
                                <Form.Control type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Start Time</Form.Label>
                                <Form.Control type="time" value={newStartTime} onChange={(e) => setNewStartTime(e.target.value)} />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>End Time</Form.Label>
                                <Form.Control type="time" value={newEndTime} onChange={(e) => setNewEndTime(e.target.value)} />
                            </Form.Group>
                        </Form>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowModal(false)}>
                            Cancel
                        </Button>
                        <Button variant="primary" onClick={handleRescheduleSubmit}>
                            Save Changes
                        </Button>
                    </Modal.Footer>
                </Modal>
                {/* Pagination */}
                <nav>
                    <ul className="pagination justify-content-center">
                        <li className={`page-item ${currentPage === 0 ? "disabled" : ""}`}>
                            <button className="page-link" onClick={prevPage}>
                                Prev
                            </button>
                        </li>
                        {Array.from({ length: totalPages }, (_, i) => (
                            <li key={i} className={` page-item ${currentPage === i + 1 ? "active" : ""}`}>
                                <button className="page-link ms-1 me-1" onClick={() => setCurrentPage(i + 1)}>
                                    {i + 1}
                                </button>
                            </li>
                        ))}
                        <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                            <button className="page-link" onClick={nextPage}>
                                Next
                            </button>
                        </li>
                    </ul>
                </nav>

                <ToastContainer />

            </div>
        </Card>

    );
};

export default Tappoinment;