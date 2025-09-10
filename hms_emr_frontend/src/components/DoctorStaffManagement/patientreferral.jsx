import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import dayjs from "dayjs";
import { FaEye, FaUserMd, FaStethoscope } from "react-icons/fa";
import { BsCalendar2Date, BsExclamationCircle } from "react-icons/bs";
import { Spinner, Alert, Button, Card, Row, Col, Badge } from "react-bootstrap";

const ReferralList = ({ patientId }) => {
    const { get } = useApi();
    const navigate = useNavigate();

    const [referrals, setReferrals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // ✅ Format date function
    const formatDate = (date) => dayjs(date).format("MM/DD/YYYY");

    // ✅ Fetch referrals by patient ID
    const fetchReferrals = async () => {
        try {
            const response = await get(`${endpoints.getReferralsByPatientId}?patientId=${patientId}`);
            
            if (response.status) {
                setReferrals(response.data || []);
            } else {
                setError("No referrals found.");
            }
        } catch (error) {
            console.error("Error fetching referrals:", error);
            setError("Failed to load referrals.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (patientId) {
            fetchReferrals();
        }
    }, [patientId]);

    return (
        <div className="container py-4">
            <div className="card shadow-lg p-4">
                <h3 className="fw-bold mb-4">Patient Referrals</h3>

                {loading ? (
                    <div className="text-center my-4">
                        <Spinner animation="border" variant="primary" />
                        <p className="mt-2">Loading...</p>
                    </div>
                ) : error ? (
                    <Alert variant="danger">
                        <BsExclamationCircle className="me-2" />
                        {error}
                    </Alert>
                ) : referrals.length === 0 ? (
                    <Alert variant="warning">No referrals found for this patient.</Alert>
                ) : (
                    <Row className="g-4">
                        {referrals.map((referral, index) => (
                            <Col key={index} md={6}>
                                <Card className="shadow-sm border-0 h-100">
                                    <Card.Body>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <h5 className="fw-bold mb-2">
                                                <FaStethoscope className="me-2" />
                                                Referral ID: {referral.id}
                                            </h5>
                                            <Badge bg={referral.status === "pending" ? "warning" : "success"}>
                                                {referral.status.toUpperCase()}
                                            </Badge>
                                        </div>
                                        <hr />

                                        <p className="mb-2">
                                            <FaUserMd className="me-2 text-primary" />
                                            <strong>Referring Doctor:</strong> {referral.referringDoctor?.fullName || "N/A"}
                                            <br />
                                            <small className="text-muted">
                                                {referral.referringDoctor?.specialization || "N/A"}
                                            </small>
                                        </p>

                                        <p className="mb-2">
                                            <FaUserMd className="me-2 text-success" />
                                            <strong>Referred To:</strong> {referral.referredToDoctor?.fullName || "External Provider"}
                                            <br />
                                            <small className="text-muted">
                                                {referral.referredToDoctor?.specialization || "N/A"}
                                            </small>
                                        </p>

                                        <p className="mb-2">
                                            <BsCalendar2Date className="me-2 text-info" />
                                            <strong>Referral Date:</strong> {formatDate(referral.referralDate)}
                                        </p>

                                        <p className="text-muted">
                                            <strong>Reason:</strong> {referral.reason}
                                        </p>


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

export default ReferralList;
