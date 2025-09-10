import React, { useEffect, useState } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import dayjs from "dayjs";
import { FaStickyNote, FaUserMd, FaCalendarAlt, FaTags, FaPlus, FaTimes } from "react-icons/fa";
import { Card, Row, Col, Spinner, Alert, Button } from "react-bootstrap";
import AddNoteForm from "./AddNote"; // Make sure path is correct

const DraftList = ({ patientId }) => {
    const { get } = useApi();

    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const fetchNotes = async () => {
        try {
            const response = await get(`${endpoints.getDraftNotes}?patientId=${patientId}`);
            if (response.status) {
                setNotes(response.data || []);
            } else {
                setError("No notes found.");
            }
        } catch (err) {
            console.error("Error fetching notes:", err);
            setError("Failed to load notes.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (patientId) {
            fetchNotes();
        }
    }, [patientId]);

    const toggleForm = () => {
        setShowForm(!showForm);
    };

    return (
        <div className="container py-4">
            <div className="card shadow-lg p-4">
                {/* <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="fw-bold">Patient Notes</h3>
                    <Button variant={showForm ? "danger" : "primary"} onClick={toggleForm}>
                        {showForm ? (
                            <>
                                <FaTimes className="me-2" />
                                Cancel
                            </>
                        ) : (
                            <>
                                <FaStickyNote className="me-2" />
                                Add Note
                            </>
                        )}
                    </Button>
                </div> */}

                {showForm && (
                    <div className="mb-4">
                        <AddNoteForm patientId={patientId} onNoteAdded={fetchNotes} />
                    </div>
                )}

                {loading ? (
                    <div className="text-center my-4">
                        <Spinner animation="border" variant="primary" />
                        <p className="mt-2">Loading...</p>
                    </div>
                ) : error ? (
                    <Alert variant="danger">{error}</Alert>
                ) : notes.length === 0 ? (
                    <Alert variant="warning">No draft found for this patient.</Alert>
                ) : (
                    <Row className="g-4">
                        {notes.map((note, index) => (
                            <Col key={index} md={6}>
                                <Card className="shadow-sm border-0 h-100">
                                    <Card.Body>
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <h5 className="fw-bold mb-0">
                                                <FaStickyNote className="me-2 text-primary" />
                                                {note.title}
                                            </h5>
                                            <span className="badge bg-info text-dark text-capitalize">
                                                <FaTags className="me-1" />
                                                {note.type}
                                            </span>
                                        </div>
                                        <hr />
                                        <p className="mb-2">
                                            <strong>Description:</strong> {note.description}
                                        </p>
                                        <p className="mb-1">
                                            <FaCalendarAlt className="me-2 text-info" />
                                            <strong>Created On:</strong>{" "}
                                            {dayjs(note.createdAt).format("MM/DD/YYYY")}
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

export default DraftList;
