import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";  // ✅ Navigation Hook
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { Table, Container, Badge, Card, Button, Form } from "react-bootstrap";
import { BsCameraVideoFill } from "react-icons/bs";  // ✅ Video Call Icon

const TelemedicineRequest = () => {
  const [appointments, setAppointments] = useState([]);
  const { get, patch } = useApi();
  const navigate = useNavigate();
  const [editingId, setEditingId] = useState(null);
  const [statusUpdate, setStatusUpdate] = useState({});

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await get(endpoints.getTeleAppointmentsByDoctor);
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

  const handleEditClick = (id, currentStatus) => {
    setEditingId(id);
    setStatusUpdate((prev) => ({
      ...prev,
      [id]: currentStatus,
    }));
  };

  const handleStatusChange = (id, newStatus) => {
    setStatusUpdate((prev) => ({
      ...prev,
      [id]: newStatus,
    }));
  };

  const handleSaveClick = async (id) => {
    try {
      const newStatus = statusUpdate[id];

      if (!newStatus) return;

      await patch(`${endpoints.updateTeleAppointmentStatus}/${id}`, { status: newStatus });

      // Refetch data after successful update
      fetchAppointments();

      setEditingId(null);
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleStartCall = (appointment) => {
    navigate(`/videoCall`, {
      state: { appointment }
    });

  };
  const handleCall = (appointment) => {
    navigate("/telemedicineCall", {
      state: { appointment }

    })
  }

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
                <th>Video Call</th>  {/* ✅ New column for video call */}
              </tr>
            </thead>
            <tbody>
              {appointments.length > 0 ? (
                appointments.map((appointment) => (
                  <tr key={appointment.id}>
                    <td>{appointment.patient?.fullName || "N/A"}</td>
                    <td>
                      {appointment.appointmentDate
                        ? new Date(appointment.appointmentDate).toLocaleDateString("en-US", {
                          month: "2-digit",
                          day: "2-digit",
                          year: "numeric",
                        })
                        : "N/A"}
                    </td>
                    <td>{appointment.startTime || "N/A"}</td>
                    <td>{appointment.endTime || "N/A"}</td>

                    <td>
                      {editingId === appointment.id ? (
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
                      {editingId === appointment.id ? (
                        <>
                          <Button
                            variant="success"
                            size="sm"
                            className="me-2"
                            onClick={() => handleSaveClick(appointment.id)}
                          >
                            Save
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setEditingId(null)}
                          >
                            Cancel
                          </Button>
                        </>
                      ) : (
                        <Button
                          variant="warning"
                          size="sm"
                          onClick={() => handleEditClick(appointment.id, appointment.status)}
                        >
                          <i className="fas fa-edit me-2"></i> 
                        </Button>

                      )}
                    </td>

                    {/* ✅ Video Call Button */}
                    {/* <td className="text-center">
                      <BsCameraVideoFill
                        size={24}
                        style={{ color: "green", cursor: "pointer" }}
                        onClick={() => handleStartCall(appointment)}
                      />
                    </td> */}
                    <td className="text-center">
                      <BsCameraVideoFill
                        size={24}
                        style={{ color: "green", cursor: "pointer" }}
                        onClick={() => handleCall(appointment)}
                        title="Start Video Call"
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center">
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

export default TelemedicineRequest;
