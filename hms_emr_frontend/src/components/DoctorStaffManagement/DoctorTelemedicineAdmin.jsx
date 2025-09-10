import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { Table, Container, Badge, Card, Button, Form } from "react-bootstrap";

const AdminTelemedicineRequest = () => {
    const { id } = useParams();
    const [appointments, setAppointments] = useState([]);
    const { get, patch } = useApi();
    const [editingStatusId, setEditingStatusId] = useState(null);
    const [editingRescheduleId, setEditingRescheduleId] = useState(null);
    const [statusUpdate, setStatusUpdate] = useState({});
    const [rescheduleData, setRescheduleData] = useState({});

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const response = await get(`${endpoints.getTeleAppointmentsByDoctor}?id=${id}`);
            if (response.status && Array.isArray(response.data)) {
                setAppointments(response.data);
            } else {
                setAppointments([]);
            }
        } catch (error) {
            console.error("Error fetching appointments:", error);
        }
    };

    const getStatusBadgeClass = (status) => {
        switch (status.toLowerCase()) {
            case "completed":
                return "success";
            case "schedule":
                return "warning";
            case "cancelled":
                return "danger";
            case "confirmed":
                return "info";
            default:
                return "primary";
        }
    };

    // Edit status
    const handleEditStatusClick = (id, currentStatus) => {
        setEditingStatusId(id);
        setStatusUpdate({ [id]: currentStatus });
    };

    const handleStatusChange = (id, newStatus) => {
        setStatusUpdate({ [id]: newStatus });
    };

    const handleSaveStatus = async (id) => {
        try {
            const newStatus = statusUpdate[id];
            if (!newStatus) return;

            await patch(`${endpoints.updateTeleAppointmentStatus}/${id}`, { status: newStatus });

            fetchAppointments();
            setEditingStatusId(null);
        } catch (error) {
            console.error("Error updating status:", error);
        }
    };

    // Edit reschedule (Date & Time)
    const handleRescheduleClick = (id, currentDate, currentStartTime, currentEndTime) => {
        setEditingRescheduleId(id);
        setRescheduleData({
            appointmentDate: currentDate,
            startTime: currentStartTime,
            endTime: currentEndTime,
        });
    };

    const handleRescheduleChange = (field, value) => {
        setRescheduleData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSaveReschedule = async (id) => {
        try {
            const { appointmentDate, startTime, endTime } = rescheduleData;
            if (!appointmentDate || !startTime || !endTime) return;

            await patch(`${endpoints.rescheduleAppointment}/${id}`, { appointmentDate, startTime, endTime });

            fetchAppointments();
            setEditingRescheduleId(null);
        } catch (error) {
            alert(error.message)
            console.error("Error rescheduling appointment:", error);
        }
    };

    return (
        <Container className="mt-4">
            <Card className="shadow mb-4 p-4" style={{ minHeight: "600px" }}>
                <Card.Header className="bg-dark text-white d-flex justify-content-between align-items-center">
                    <h4 className="mb-0">Telemedicine Requests</h4>
                </Card.Header>
                <Card.Body>
                    <Table striped bordered hover responsive>
                        <thead className="bg-light">
                            <tr>
                                <th>Patient Name</th>
                                <th>Date</th>
                                <th>Start Time</th>
                                <th>End Time</th>
                                <th>Status</th>
                                <th>Purpose of Visit</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.length > 0 ? (
                                appointments.map((appointment) => (
                                    <tr key={appointment.id}>
                                        <td>{appointment.patient?.fullName || "N/A"}</td>

                                        <td>
                                            {editingRescheduleId === appointment.id ? (
                                                <Form.Control
                                                    type="date"
                                                    value={rescheduleData.appointmentDate}
                                                    onChange={(e) =>
                                                        handleRescheduleChange("appointmentDate", e.target.value)
                                                    }
                                                />
                                            ) : (
                                                appointment.appointmentDate
                                                    ? new Date(appointment.appointmentDate).toLocaleDateString("en-US", {
                                                          month: "2-digit",
                                                          day: "2-digit",
                                                          year: "numeric",
                                                      })
                                                    : "N/A"
                                            )}
                                        </td>

                                        <td>
                                            {editingRescheduleId === appointment.id ? (
                                                <Form.Control
                                                    type="time"
                                                    value={rescheduleData.startTime}
                                                    onChange={(e) =>
                                                        handleRescheduleChange("startTime", e.target.value)
                                                    }
                                                />
                                            ) : (
                                                appointment.startTime || "N/A"
                                            )}
                                        </td>

                                        <td>
                                            {editingRescheduleId === appointment.id ? (
                                                <Form.Control
                                                    type="time"
                                                    value={rescheduleData.endTime}
                                                    onChange={(e) =>
                                                        handleRescheduleChange("endTime", e.target.value)
                                                    }
                                                />
                                            ) : (
                                                appointment.endTime || "N/A"
                                            )}
                                        </td>

                                        <td>
                                            {editingStatusId === appointment.id ? (
                                                <Form.Select
                                                    value={statusUpdate[appointment.id] || appointment.status}
                                                    onChange={(e) =>
                                                        handleStatusChange(appointment.id, e.target.value)
                                                    }
                                                >
                                                    <option value="confirmed">Confirmed</option>
                                                    <option value="cancelled">Cancelled</option>
                                                    <option value="completed">Completed</option>
                                                </Form.Select>
                                            ) : (
                                                <Badge bg={getStatusBadgeClass(appointment.status)}>
                                                    {appointment.status}
                                                </Badge>
                                            )}
                                        </td>

                                        <td>{appointment.reasonForVisit || "N/A"}</td>

                                        <td>
                                            {editingStatusId === appointment.id ? (
                                                <>
                                                    <Button
                                                        variant="success"
                                                        size="sm"
                                                        className="me-2"
                                                        onClick={() => handleSaveStatus(appointment.id)}
                                                    >
                                                        Save Status
                                                    </Button>
                                                    <Button
                                                        variant="secondary"
                                                        size="sm"
                                                        onClick={() => setEditingStatusId(null)}
                                                    >
                                                        Cancel
                                                    </Button>
                                                </>
                                            ) : editingRescheduleId === appointment.id ? (
                                                <>
                                                    <Button
                                                        variant="success"
                                                        size="sm"
                                                        className="me-2"
                                                        onClick={() => handleSaveReschedule(appointment.id)}
                                                    >
                                                        Save Reschedule
                                                    </Button>
                                                    <Button
                                                        variant="secondary"
                                                        size="sm"
                                                        onClick={() => setEditingRescheduleId(null)}
                                                    >
                                                        Cancel
                                                    </Button>
                                                </>
                                            ) : (
                                                <>
                                                    <Button
                                                        variant="warning"
                                                        size="sm"
                                                        className="me-2"
                                                        onClick={() =>
                                                            handleEditStatusClick(appointment.id, appointment.status)
                                                        }
                                                    >
                                                        Edit Status
                                                    </Button>
                                                    <Button
                                                        variant="primary"
                                                        size="sm"
                                                        onClick={() =>
                                                            handleRescheduleClick(
                                                                appointment.id,
                                                                appointment.appointmentDate,
                                                                appointment.startTime,
                                                                appointment.endTime
                                                            )
                                                        }
                                                    >
                                                        Reschedule
                                                    </Button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="text-center">
                                        No appointments available.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default AdminTelemedicineRequest;
