import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { Table, Container, Badge, Card, Button } from "react-bootstrap";

const TelemedicinePatientAppointmentList = () => {
  const [appointments, setAppointments] = useState([]);
  const { get } = useApi();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await get(endpoints.getTeleAppointmentsByPatient);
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
    switch (status.toLowerCase()) {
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
      <Card className="shadow mb-4 p-4" style={{ minHeight: "600px" }}>
        <Card.Header className="bg-dark text-white d-flex justify-content-between align-items-center">
          <h4 className="mb-0"> Telemedicine Appointments</h4>
          <Button variant="primary" onClick={() => navigate("/add_telemedicine_appointmnet")}>
            Add Appointment
          </Button>
        </Card.Header>
        <Card.Body>
          <Table striped bordered hover responsive>
            <thead className="bg-light">
              <tr>
                <th>Doctor Name</th>
                <th>Date</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>Status</th>
                <th>Purpose of Visit</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length > 0 ? (
                appointments.map((appointment) => (
                  <tr key={appointment.id}>
                    <td>{appointment.doctor?.fullName || "N/A"}</td>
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
                      <Badge bg={getStatusBadgeClass(appointment.status)}>
                        {appointment.status}
                      </Badge>
                    </td>
                    <td>{appointment.reasonForVisit || "N/A"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">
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

export default TelemedicinePatientAppointmentList;
