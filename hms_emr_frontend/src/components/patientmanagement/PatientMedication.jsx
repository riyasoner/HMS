import { useState, useEffect } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { Table, Container, Badge, Card } from "react-bootstrap";

const PatientMedication = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const { get } = useApi();

  useEffect(() => {
    const fetchPrescriptions = async () => {
      try {
        const response = await get(endpoints.getPrescriptionsByPatient);
        setPrescriptions(response.data);
      } catch (error) {
        console.error("Error fetching prescriptions:", error);
      }
    };

    fetchPrescriptions();
  }, []);

  return (
    <Container className="mt-4">
      <Card className="shadow mb-4 p-4" style={{ minHeight: "600px" }}>
        <Card.Header className="bg-dark text-white">
          <h4 className="mb-0">Medication</h4>
        </Card.Header>
        <Card.Body>
          <Table striped bordered hover responsive>
            <thead className="bg-light">
              <tr>
                <th>Doctor Name</th>
                <th>Medication</th>
                <th>Date</th>
                <th>Status</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {prescriptions.length > 0 ? (
                prescriptions.map((prescription) => (
                  <tr key={prescription.id}>
                    <td>{prescription.doctor?.fullName || "N/A"}</td>
                    <td>{prescription.medication}</td>
                    <td>
                      {prescription.prescriptionDate
                        ? new Date(prescription.prescriptionDate).toLocaleDateString("en-US", {
                          month: "2-digit",
                          day: "2-digit",
                          year: "numeric",
                        })
                        : "N/A"}
                    </td>
                    <td>
                      <Badge
                        bg={
                          prescription.status === "Completed"
                            ? "success"
                            : "warning"
                        }
                      >
                        {prescription.status}
                      </Badge>
                    </td>
                    <td>{prescription.notes || "N/A"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No prescriptions available.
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

export default PatientMedication;
