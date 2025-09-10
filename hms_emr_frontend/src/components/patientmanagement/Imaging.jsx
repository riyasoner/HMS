import React, { useEffect, useState } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { Spinner, Alert, Card, Button, Row, Col, Badge } from "react-bootstrap";
import { FaDownload, FaEye, FaFileAlt, FaHospital } from "react-icons/fa";

const ImagingDetails = () => {
    const { get } = useApi();
    const [imagingData, setImagingData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchImagingData = async () => {
            try {
                const response = await get(`${endpoints.getAllImagingByPatient}`);

                if (response.status) {
                    setImagingData(response.data);
                } else {
                    setError(response.message || "No imaging records found.");
                }
            } catch (error) {
                console.error("Error fetching imaging data:", error);
                setError("Server error while fetching imaging data.");
            } finally {
                setLoading(false);
            }
        };

            fetchImagingData();
        
    }, []);

    if (loading) return <div className="text-center my-5"><Spinner animation="border" /></div>;
    if (error) return <Alert variant="danger" className="text-center">{error}</Alert>;

    return (
        <div className="container py-4">
            {imagingData.length === 0 ? (
                <Alert variant="info">No imaging records found for this patient.</Alert>
            ) : (
                <Row>
                    {imagingData.map((imaging) => (
                        <Col md={6} lg={4} key={imaging.id} className="mb-4">
                            <Card className="shadow-lg">
                                <Card.Body>
                                    <Card.Title className="fw-bold">
                                        <FaFileAlt className="me-2" /> {imaging.imagingType}
                                    </Card.Title>
                                    <Card.Subtitle className="text-muted mb-2">{imaging.bodyPart}</Card.Subtitle>

                                    <div className="mt-3">
                                        <p>
                                            <FaHospital className="me-2" />
                                            <strong>Hospital:</strong> {imaging.hospital}
                                        </p>
                                        <p>
                                            <i className="fa-solid fa-location-dot me-2"></i>
                                            <strong>Location:</strong> {imaging.location}
                                        </p>
                                        <p>
                                            <i className="fa-regular fa-calendar-days me-2"></i>
                                            <strong>Date:</strong> {new Date(imaging.imagingDate).toLocaleDateString()}
                                        </p>

                                        <div className="mt-2">
                                            <Badge bg="info" className="me-2">Findings:</Badge>
                                            <span>{imaging.findings}</span>
                                        </div>

                                        <div className="mt-2">
                                            <Badge bg="warning" className="me-2">Diagnosis:</Badge>
                                            <span>{imaging.diagnosis}</span>
                                        </div>
                                    </div>

                                    <div className="d-flex justify-content-between mt-4">
                                        {/* ✅ View File */}
                                        {imaging.imagingFile && (
                                            <a
                                                href={`${imaging.imagingFile}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-outline-primary"
                                            >
                                                <FaEye className="me-2" /> View Imaging
                                            </a>
                                        )}

                                        {/* ✅ Download Report */}
                                        {imaging.reportFile && (
                                            <a
                                                href={imaging.reportFile}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                download={`Report_${imaging.patientId}_${imaging.id}.pdf`}   // Set the proper filename
                                                className="btn btn-outline-success"
                                            >
                                                <FaDownload className="me-2" /> Download Report
                                            </a>
                                        )}
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    );
};

export default ImagingDetails;
