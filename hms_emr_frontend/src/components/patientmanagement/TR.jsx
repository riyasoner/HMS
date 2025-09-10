import { useState, useEffect } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { Container, Card, Badge, Row, Col } from "react-bootstrap";
import { FaUserMd, FaCalendarAlt, FaClock, FaClipboardList, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const TR = ({ patientId }) => {
  const [appointments, setAppointments] = useState([]);
  const { get } = useApi();

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await get(`${endpoints.getTeleAppointmentsByPatient}?patientId=${patientId}`);
        if (response.status && Array.isArray(response.data)) {
          setAppointments(response.data);
        } else {
          setAppointments([]);
        }
      } catch (error) {
        console.error("Error fetching appointments:", error);
      }
    };

    fetchAppointments();
  }, []);

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "success";
      case "upcoming":
        return "warning";
      case "canceled":
        return "danger";
      default:
        return "primary";
    }
  };

  return (
    <Container className="mt-4">
      <h5 className="mb-4 text-start fw-bold">Telemedicine Appointments Request</h5>
      {appointments.length > 0 ? (
        <Row className="g-4">
          {appointments.map((appointment) => (
            <Col key={appointment.id} md={6}>
              <Card className="shadow-sm border-0 h-100">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold">
                      <FaUserMd className="me-2 text-primary" />
                      {appointment.doctor?.fullName || "N/A"}
                    </h5>
                    <Badge bg={getStatusBadgeClass(appointment.status)} className="px-3 py-2">
                      {appointment.status === "completed" ? (
                        <FaCheckCircle className="me-1" />
                      ) : (
                        <FaTimesCircle className="me-1" />
                      )}
                      {appointment.status}
                    </Badge>
                  </div>
                  <hr />

                  <div className="mb-3">
                    <p className="mb-1">
                      <FaCalendarAlt className="me-2 text-info" />
                      <strong>Date:</strong>{" "}
                      {appointment.appointmentDate
                        ? new Date(appointment.appointmentDate).toLocaleDateString("en-US", {
                            month: "2-digit",
                            day: "2-digit",
                            year: "numeric",
                          })
                        : "N/A"}
                    </p>

                    <p className="mb-1">
                      <FaClock className="me-2 text-secondary" />
                      <strong>Time:</strong> {appointment.startTime || "N/A"} - {appointment.endTime || "N/A"}
                    </p>

                    <p className="mb-1">
                      <FaClipboardList className="me-2 text-danger" />
                      <strong>Reason:</strong> {appointment.reasonForVisit || "N/A"}
                    </p>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <p className="text-center mt-4">No appointments available.</p>
      )}
    </Container>
  );
};

export default TR;
