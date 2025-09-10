import { useState, useEffect } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { Table, Container, Badge, Card, Modal, Button, Form } from "react-bootstrap";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";

const DoctorPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const { get ,patch,del} = useApi();
  const [showModal, setShowModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [prescriptionData, setPrescriptionData] = useState({
    patientName: "",
    prescriptionDate: new Date().toISOString().split("T")[0], // Default today’s date
    medication: "",
    status: "Pending",
    notes: ""
  });


  useEffect(() => {
    fetchPrescriptions();
  }, []);
  
  const fetchPrescriptions = async () => {
    try {
      const response = await get(endpoints.getPrescriptionsByDoctor);
      setPrescriptions(response.data);
    } catch (error) {
      console.error("Error fetching prescriptions:", error);
    }
  };

  const handleEdit = (patient) => {
    setSelectedPatient(patient);
    setShowModal(true);
    setPrescriptionData({
      patientName: "",
      prescriptionDate: new Date().toISOString().split("T")[0], // Default today’s date
      medication: "",
      status: "Pending",
      notes: ""
    });
  }

  // Close Modal
  const handleClose = () => {
    setShowModal(false);
    setSelectedPatient(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedPatient((prev) => ({
      ...prev,
      [name]: value
    }))
  };

  // Submit Prescription
  const handleSubmitPrescription = async () => {
    if (!selectedPatient.medication.trim()) 
      return alert("Please enter medication");
    try {
      await patch(`${endpoints.updatePrescription}/${selectedPatient?.id}`, selectedPatient);
      await fetchPrescriptions();
      toast.success('Prescription updated successfully!')
      handleClose();
    } catch (error) {
      toast.error('Failed to update prescription')
    }
  };

  const handleDelete = async (prescriptionId) => {
 
    try {
      const res= await del(`${endpoints.deletePrescription}/${prescriptionId}`);
      toast.success('Prescription deleted successfully !!!')
      fetchPrescriptions();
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


  return (
    <Container className="mt-4">
      <Card className="shadow mb-4 p-4" style={{ minHeight: "600px" }}>
        <Card.Header className="bg-dark text-white">
          <h4 className="mb-0">Prescriptions</h4>
        </Card.Header>
        <Card.Body>
          <Table striped bordered hover responsive>
            <thead className="bg-light">
              <tr>
                <th>Patient Name</th>
                <th>Medication</th>
                <th>Date</th>
                <th>Status</th>
                <th>Notes</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {prescriptions.length > 0 ? (
                prescriptions.map((prescription) => (
                  <tr key={prescription.id}>
                    <td>{prescription.patient?.fullName || "N/A"}</td>
                    <td>{prescription.medication}</td>
                    <td>
  {prescription.prescriptionDate 
    ? new Date(prescription.prescriptionDate).toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric'
      }) 
    : ""}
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
                    <td className="d-flex justify-content-center">
                      <div
                        onClick={() => handleEdit(prescription)}
                      >
                        <button className="btn btn-warning btn-sm me-2">
                          <FiEdit />
                        </button>
                      </div>
                      <button
                        className="btn btn-danger btn-sm me-2"
                      onClick={() => handleDeleteClick(prescription.id)}
                      >
                        <FiTrash2 />
                      </button>
                    </td>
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

      {/* Prescription Modal */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Prescribe Medication</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedPatient && (
            <div>
              <p><strong>Patient:</strong> {selectedPatient?.patient?.fullName}</p>
              <Form.Group className="mb-3">
                <Form.Label>Medication</Form.Label>
                <Form.Control
                  type="text"
                  name="medication"
                  value={selectedPatient.medication}
                  onChange={handleChange}
                  placeholder="Enter medication..."
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Prescription Date</Form.Label>
                <Form.Control
                  type="date"
                  name="prescriptionDate"
                  value={selectedPatient.prescriptionDate ? selectedPatient.prescriptionDate.split("T")[0] : ""}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Status</Form.Label>
                <Form.Select
                  name="status"
                  value={selectedPatient.status}
                  onChange={handleChange}
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Notes</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="notes"
                  value={selectedPatient.notes}
                  onChange={handleChange}
                  placeholder="Enter notes..."
                />
              </Form.Group>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleSubmitPrescription}>
            Save Prescription
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default DoctorPrescriptions;
