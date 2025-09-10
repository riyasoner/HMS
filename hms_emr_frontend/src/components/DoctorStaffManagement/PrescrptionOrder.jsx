import React, { useEffect, useState } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import Select from "react-select";

const PrescriptionComponent = ({ patientId, handleClose }) => {
  const { post, get } = useApi();
  const [medications, setMedications] = useState([]);

  useEffect(() => {
    const fetchMedication = async () => {
      try {
        const response = await get("https://rxnav.nlm.nih.gov/REST/drugs.json?name=paracetamol");

        const conceptGroups = response?.drugGroup?.conceptGroup || [];
        const names = [];

        conceptGroups.forEach(group => {
          if (group.conceptProperties) {
            group.conceptProperties.forEach(item => {
              if (item.name) {
                names.push(item.name);
              }
            });
          }
        });

        // Prepare options for react-select
        const options = names.map(name => ({
          label: name.length > 50 ? name.slice(0, 50) + "..." : name,
          value: name,
        }));

        setMedications(options);
      } catch (error) {
        console.error("Error fetching medication", error);
      }
    };

    fetchMedication();
  }, []);

  const [prescriptionData, setPrescriptionData] = useState({
    medication: null, // changed to null since react-select value is an object
    prescriptionDate: new Date().toISOString().split("T")[0],
    notes: "",
    status: "Pending",
  });

  // handle change for normal inputs
  const handleChange = (e) => {
    setPrescriptionData({
      ...prescriptionData,
      [e.target.name]: e.target.value,
    });
  };

  // handle change for react-select medication
  const handleMedicationChange = (selectedOption) => {
    setPrescriptionData({
      ...prescriptionData,
      medication: selectedOption,
    });
  };

  const handleSubmitPrescription = async () => {
    if (!prescriptionData.medication || !prescriptionData.medication.value.trim()) {
      alert("Please enter medication");
      return;
    }

    try {
      await post(endpoints.addPrescription, {
        patientId,
        medication: prescriptionData.medication.value,
        prescriptionDate: prescriptionData.prescriptionDate,
        notes: prescriptionData.notes,
        status: prescriptionData.status,
      });

      alert("Prescription saved successfully!");
      if (handleClose) handleClose();

      setPrescriptionData({
        medication: null,
        prescriptionDate: new Date().toISOString().split("T")[0],
        notes: "",
        status: "Pending",
      });
    } catch (error) {
      console.error("Error saving prescription:", error);
      alert("Failed to save prescription.");
    }
  };

  return (
    <div className="mt-4">
      <h5>Add Prescription</h5>
      <Form>
        <Row className="align-items-end g-2">
          <Col md>
            <Form.Label>Medication</Form.Label>
            <Select
              options={medications}
              value={prescriptionData.medication}
              onChange={handleMedicationChange}
              placeholder="Search Medication..."
              isClearable
            />
          </Col>

          <Col md>
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              name="prescriptionDate"
              value={prescriptionData.prescriptionDate}
              onChange={handleChange}
            />
          </Col>

          <Col md>
            <Form.Label>Notes</Form.Label>
            <Form.Control
              type="text"
              name="notes"
              value={prescriptionData.notes}
              onChange={handleChange}
              placeholder="Notes"
            />
          </Col>

          <Col md>
            <Form.Label>Status</Form.Label>
            <Form.Select
              name="status"
              value={prescriptionData.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </Form.Select>
          </Col>

          <Col md="auto" className="d-flex gap-2">
            <Button variant="success" onClick={handleSubmitPrescription}>
              Save
            </Button>
            <Button variant="primary">Order</Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default PrescriptionComponent;
