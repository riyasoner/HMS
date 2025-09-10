import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Spinner, Alert, Card, Button, Container, Row, Col, Badge } from "react-bootstrap";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";

const PatientNotifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const { get } = useApi();

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const response = await get(endpoints.getNotification);
                setNotifications(response);
            } catch (error) {
                setError("Failed to load notifications.");
                console.error("Error fetching notifications:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchNotifications();
    }, []);

    const handleJoinCall = (channelName, token, id) => {
        navigate("/patientvideoCall", { state: { channelName, token, id } });
    };

    return (
        <Container className="py-5 bg-light min-vh-100">
            <h2 className="text-start text-primary fw-bold mb-4"> Patient Notifications</h2>

            {loading && (
                <div className="text-center">
                    <Spinner animation="border" variant="primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </Spinner>
                </div>
            )}

            {error && <Alert variant="danger">{error}</Alert>}

            <Row className="justify-content-start">
                {notifications.length > 0 ? (
                    notifications.map((notification) => (
                        <Col md={8} key={notification.id} className="mb-3">
                            <Card className="shadow-lg p-3 border-0">
                                <Card.Body className="d-flex justify-content-between align-items-center">
                                    <div className="d-flex align-items-center">
                                        {/* {notification.isRead && <Badge bg="danger" className="me-2">🔴</Badge>} */}
                                        <Card.Text className="mb-0 text-secondary fw-semibold">
                                            {notification.message}
                                        </Card.Text>
                                    </div>

                                    <Button
                                        variant={notification.isRead ? "secondary" : "success"}
                                        onClick={() => !notification.isRead && handleJoinCall(notification.channelName, notification.token, notification.id)}
                                        disabled={notification.isRead}  // Disable the button if the call is ended
                                    >
                                        {notification.isRead ? "📞 Call Ended" : "📞 Join Call"}
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))
                ) : (
                    <Col md={8}>
                        <Alert variant="info" className="text-center">
                            No notifications available
                        </Alert>
                    </Col>
                )}
            </Row>
        </Container>
    );
};

export default PatientNotifications;
