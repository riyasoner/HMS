import React, { useEffect, useState } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import dayjs from "dayjs";
import { FaPills, FaClock, FaUserMd, FaCalendarAlt, FaNotesMedical, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { Card, Row, Col, Spinner, Alert, Badge } from "react-bootstrap";

const MedicationList = ({ patientId }) => {
    const { get } = useApi();

    const [prescriptions, setPrescriptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // ✅ Format date function
    const formatDate = (date) => dayjs(date).format("MM/DD/YYYY");

    // ✅ Fetch prescriptions by patient IDAdd Prescription
    const fetchPrescriptions = async () => {
        try {
            const response = await get(`${endpoints.getPrescriptionsByPatientId}?patientId=${patientId}`);

            if (response.status) {
                setPrescriptions(response.data || []);
            } else {
                setError("No prescriptions found.");
            }
        } catch (error) {
            console.error("Error fetching prescriptions:", error);
            setError("Failed to load prescriptions.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (patientId) {
            fetchPrescriptions();
        }
    }, [patientId]);

    return (
        <div className="container py-4">
            <div className="card shadow-lg p-4">
                <h3 className="fw-bold mb-4">Patient Prescriptions</h3>

                {loading ? (
                    <div className="text-center my-4">
                        <Spinner animation="border" variant="primary" />
                        <p className="mt-2">Loading...</p>
                    </div>
                ) : error ? (
                    <Alert variant="danger">{error}</Alert>
                ) : prescriptions.length === 0 ? (
                    <Alert variant="warning">No prescriptions found for this patient.</Alert>
                ) : (
                    <Row className="g-4">
                        {prescriptions.map((prescription, index) => (
                            <Col key={index} md={6}>
                                <Card className="shadow-sm border-0 h-100">
                                    <Card.Body>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <h5 className="fw-bold">
                                                <FaPills className="me-2 text-primary" />
                                                {prescription.medication}
                                            </h5>
                                            <Badge bg={prescription.status === "completed" ? "success" : "warning"}>
                                                {prescription.status === "completed" ? (
                                                    <FaCheckCircle className="me-1" />
                                                ) : (
                                                    <FaTimesCircle className="me-1" />
                                                )}
                                                {prescription.status}
                                            </Badge>
                                        </div>
                                        <hr />

                                        <div className="mb-3">
                                            <p className="mb-1">
                                                <FaCalendarAlt className="me-2 text-info" />
                                                <strong>Prescription Date:</strong> {formatDate(prescription.prescriptionDate)}
                                            </p>

                                            <p className="mb-1">
                                                <FaNotesMedical className="me-2 text-secondary" />
                                                <strong>Notes:</strong> {prescription.notes || "No notes available"}
                                            </p>

                                            <p className="mb-1">
                                                <FaUserMd className="me-2 text-danger" />
                                                <strong>Prescribed By:</strong> {prescription.doctor?.fullName || "N/A"}
                                            </p>

                                            <p className="mb-1">
                                                <strong>Specialization:</strong> {prescription.doctor?.specialization || "N/A"}
                                            </p>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                )}
            </div>
        </div>
    );
};

export default MedicationList;
