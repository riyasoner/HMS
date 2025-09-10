import React, { useEffect, useState } from "react";
import { FaFlask, FaCalendarAlt, FaUserMd, FaNotesMedical, FaCheckCircle, FaClock, FaFileDownload, FaList } from "react-icons/fa";
import { Card, Row, Col, Spinner, Alert, Badge, Button, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import dayjs from "dayjs";

const LabResults = ({ patientId }) => {
    const { get } = useApi();
    const navigate = useNavigate();

    const [labResults, setLabResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // ✅ Format date function
    const formatDate = (date) => dayjs(date).format("MM/DD/YYYY");

    // ✅ Fetch Lab Results by Patient ID
    const fetchLabResults = async () => {
        try {
            const response = await get(`${endpoints.getTestsByPatientIdWithResults}?patientId=${patientId}`);

            if (response.status ) {
                const formattedResults = response.data.map((result) => ({
                    ...result,
                    // ✅ Safely parse parameters, ensuring it's always an array
                    parameters: result.parameters
                        ? Array.isArray(result.parameters)
                            ? result.parameters
                            : JSON.parse(result.parameters || "[]")
                        : [],
                }));

                setLabResults(formattedResults);
            } else {
                setError("No lab results found.");
            }
        } catch (error) {
            console.error("Error fetching lab results:", error);
            setError("Failed to load lab results.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (patientId) {
            fetchLabResults();
        }
    }, [patientId]);

    return (
        <div className="container py-4">
            <div className="card shadow-lg p-4">
                <h3 className="fw-bold mb-4">Patient Lab Results</h3>

                {loading ? (
                    <div className="text-center my-4">
                        <Spinner animation="border" variant="primary" />
                        <p className="mt-2">Loading...</p>
                    </div>
                ) : error ? (
                    <Alert variant="danger">{error}</Alert>
                ) : labResults.length === 0 ? (
                    <Alert variant="warning">No lab results found for this patient.</Alert>
                ) : (
                    <Row className="g-4">
                        {labResults.map((result, index) => (
                            <Col key={index} md={6}>
                                <Card className="shadow-sm border-0 h-100">
                                    <Card.Body>
                                        {/* ✅ Header with test name and status */}
                                        <div className="d-flex justify-content-between align-items-center">
                                            <h5 className="fw-bold">
                                                <FaFlask className="me-2 text-primary" />
                                                {result.testName}
                                            </h5>
                                            <Badge
                                                bg={result.status === "Completed" ? "success" : "warning"}
                                            >
                                                {result.status === "Completed" ? (
                                                    <FaCheckCircle className="me-1" />
                                                ) : (
                                                    <FaClock className="me-1" />
                                                )}
                                                {result.status}
                                            </Badge>
                                        </div>
                                        <hr />

                                        {/* ✅ Test Details */}
                                        <p className="mb-2">
                                            <FaCalendarAlt className="me-2 text-info" />
                                            <strong>Test Date:</strong> {formatDate(result.testDate)}
                                        </p>

                                        <p className="mb-2">
                                            <FaUserMd className="me-2 text-danger" />
                                            <strong>Doctor:</strong> {result.doctor?.fullName || "N/A"}
                                        </p>

                                        <p className="mb-2">
                                            <FaNotesMedical className="me-2 text-secondary" />
                                            <strong>Description:</strong> {result.resultDescription || "No description available."}
                                        </p>


                                        {/* ✅ Display Parameters */}
                                        {result.parameters.length > 0 && (
                                            <div className="mb-3">
                                                <h6><FaList className="me-1" /> Parameters:</h6>
                                                <Table striped bordered hover size="sm">
                                                    <thead>
                                                        <tr>
                                                            <th>Parameter</th>
                                                            <th>Value</th>
                                                            <th>Reference Range</th>
                                                            <th>Flag</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {result.parameters.map((param, idx) => (
                                                            <tr key={idx}>
                                                                <td>{param.parameter}</td>
                                                                <td>{param.value}</td>
                                                                <td>{param.referenceRange}</td>
                                                                <td>
                                                                    <Badge bg={param.flag === "Normal" ? "success" : "danger"}>
                                                                        {param.flag}
                                                                    </Badge>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </Table>
                                            </div>
                                        )}

                                        {/* ✅ View/Download Result File */}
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

export default LabResults;
