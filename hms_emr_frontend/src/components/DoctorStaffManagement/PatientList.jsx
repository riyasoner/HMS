import { useState, useEffect } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Table from "react-bootstrap/Table";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";

import endpoints from "../../api/endPoints";
import useApi from "../../hooks/useApi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const DoctorPatientList = () => {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const { get, post } = useApi();
  const [showModal, setShowModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [prescriptionData, setPrescriptionData] = useState({
    prescriptionDate: new Date().toISOString().split("T")[0],
    notes: "",
    status: "Pending",
  });
  const [medicationList, setMedicationList] = useState([
    {
      medicineName: "",
      dosage: "",
      frequency: "",
      duration: "",
      instructions: "",
    },
  ]);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await get(endpoints.getDoctorPatients);
        setPatients(response.data);
      } catch (error) {
        console.error("Error fetching patients:", error);
      }
    };

    fetchPatients();
  }, []);

  const handlePrescribeClick = (patient) => {
    setSelectedPatient(patient);
    setShowModal(true);
    setPrescriptionData({
      prescriptionDate: new Date().toISOString().split("T")[0],
      notes: "",
      status: "Pending",
    });
    setMedicationList([
      {
        medicineName: "",
        dosage: "",
        frequency: "",
        duration: "",
        instructions: "",
      },
    ]);
  };

  const navigatePatientHistory = (e, patientId) => {
    e.preventDefault();
    navigate(`/doctor/patient-history/${patientId}`);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedPatient(null);
  };

  const handleChange = (e) => {
    setPrescriptionData({ ...prescriptionData, [e.target.name]: e.target.value });
  };

  const handleMedicationChange = (index, e) => {
    const updatedList = [...medicationList];
    updatedList[index][e.target.name] = e.target.value;
    setMedicationList(updatedList);
  };

  const addMedicationRow = () => {
    setMedicationList([
      ...medicationList,
      {
        medicineName: "",
        dosage: "",
        frequency: "",
        duration: "",
        instructions: "",
      },
    ]);
  };

  const removeMedicationRow = (index) => {
    const updatedList = medicationList.filter((_, i) => i !== index);
    setMedicationList(updatedList);
  };

  const handleSubmitPrescription = async () => {
    if (!medicationList.length || medicationList.some((m) => !m.medicineName.trim())) {
      return alert("Please add at least one valid medicine.");
    }

    try {
      const medicationNames = medicationList.map((m) => m.medicineName).join(", ");
      const payload = {
        patientId: selectedPatient.id,
        doctorId: selectedPatient.doctorId || 1, // Replace as needed
        medication: medicationNames,
        medicationList,
        prescriptionDate: prescriptionData.prescriptionDate,
        notes: prescriptionData.notes,
        status: prescriptionData.status,
        userId: 1, // Replace if required
        hospitalId: 3, // Replace if required
      };

      const res= await post(endpoints.addPrescription, payload);
      toast.success(res.message|| "Medication Added Successfully")
      
      handleClose();
    } catch (error) {
      console.error("Error saving prescription:", error);
      toast.error(error.message||"Failed to save prescription.");
    }
  };

  return (
    <div className="container mt-4">
      <Card className="shadow-lg rounded-3">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="mb-0 fw-bold">Patient List</h4>
          </div>

          <div className="table-responsive">
            <Table striped bordered hover className="mb-0">
              <thead className="bg-dark text-white text-center">
                <tr>
                  <th className="p-3">Patient ID</th>
                  <th className="p-3">Full Name</th>
                  <th className="p-3">Gender</th>
                  <th className="p-3">Age</th>
                  <th className="p-3">Date of Birth</th>
                  <th className="p-3">Contact</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients.length > 0 ? (
                  patients.map((patient) => (
                    <tr key={patient.id} className="text-center">
                      <td className="p-3">{patient.id || "N/A"}</td>
                      <td className="p-3">{patient.fullName || "N/A"}</td>
                      <td className="p-3">{patient.gender || "N/A"}</td>
                      <td className="p-3">{patient.age || "N/A"}</td>
                      <td className="p-3">{patient.dob ? patient.dob.split("T")[0] : "N/A"}</td>
                      <td className="p-3">{patient.contact || "N/A"}</td>
                      <td className="p-3 d-flex justify-content-center gap-2">
                        <Button variant="success" size="sm" onClick={() => handlePrescribeClick(patient)}>
                          Prescribe
                        </Button>
                        <Button variant="primary" size="sm" onClick={(e) => navigatePatientHistory(e, patient.id)}>
                          View History
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center text-muted p-4">
                      No patients found
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={handleClose} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Prescribe Medication</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedPatient && (
            <>
              <p>
                <strong>Patient:</strong> {selectedPatient.fullName}
              </p>

              <Form.Label>Medications</Form.Label>
              {medicationList.map((med, index) => (
                <div key={index} className="border p-3 rounded mb-3">
                  <div className="row g-2">
                    <div className="col-md-4">
                      <Form.Control
                        type="text"
                        name="medicineName"
                        placeholder="Medicine Name"
                        value={med.medicineName}
                        onChange={(e) => handleMedicationChange(index, e)}
                      />
                    </div>
                    <div className="col-md-2">
                      <Form.Control
                        type="text"
                        name="dosage"
                        placeholder="Dosage"
                        value={med.dosage}
                        onChange={(e) => handleMedicationChange(index, e)}
                      />
                    </div>
                    <div className="col-md-2">
                      <Form.Control
                        type="text"
                        name="frequency"
                        placeholder="Frequency"
                        value={med.frequency}
                        onChange={(e) => handleMedicationChange(index, e)}
                      />
                    </div>
                    <div className="col-md-2">
                      <Form.Control
                        type="text"
                        name="duration"
                        placeholder="Duration"
                        value={med.duration}
                        onChange={(e) => handleMedicationChange(index, e)}
                      />
                    </div>
                    <div className="col-md-2">
                      <Form.Control
                        type="text"
                        name="instructions"
                        placeholder="Instructions"
                        value={med.instructions}
                        onChange={(e) => handleMedicationChange(index, e)}
                      />
                    </div>
                  </div>
                  {medicationList.length > 1 && (
                    <div className="text-end mt-2">
                      <Button variant="danger" size="sm" onClick={() => removeMedicationRow(index)}>
                        Remove
                      </Button>
                    </div>
                  )}
                </div>
              ))}

              <Button variant="outline-secondary" size="sm" onClick={addMedicationRow}>
                + Add More Medication
              </Button>

              <hr />

              <Form.Group className="mb-3 mt-3">
                <Form.Label>Prescription Date</Form.Label>
                <Form.Control
                  type="date"
                  name="prescriptionDate"
                  value={prescriptionData.prescriptionDate}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Notes</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="notes"
                  value={prescriptionData.notes}
                  onChange={handleChange}
                  placeholder="Enter notes..."
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Status</Form.Label>
                <Form.Select name="status" value={prescriptionData.status} onChange={handleChange}>
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                </Form.Select>
              </Form.Group>
            </>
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
    </div>
  );
};

export default DoctorPatientList;
