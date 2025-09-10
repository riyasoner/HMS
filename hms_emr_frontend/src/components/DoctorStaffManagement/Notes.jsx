import React, { useEffect, useState } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import dayjs from "dayjs";
import {
  FaStickyNote,
  FaCalendarAlt,
  FaTags,
  FaTimes,
  FaTrash,
  FaEdit,
} from "react-icons/fa";
import { Card, Row, Col, Spinner, Alert, Button } from "react-bootstrap";
import AddNoteForm from "./AddNote";

const NotesList = ({ patientId }) => {
  const { get, del } = useApi();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);

  const fetchNotes = async () => {
    try {
      const response = await get(`${endpoints.getNotes}?patientId=${patientId}`);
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

  const toggleForm = (note = null) => {
    setSelectedNote(note);
    setShowForm(!showForm);
  };

  const confirmDelete = async (note) => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      const response = await del(`${endpoints.deleteNote}/${note.id}`);
      if (response.status) {
        fetchNotes(); // Refresh list
      } else {
        alert("Failed to delete note.");
      }
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Error deleting note.");
    }
  };

  return (
    <div className="container py-4">
      <div className="card shadow-lg p-4">
        <Row className="align-items-center justify-content-between mb-4 g-3">
          <Col xs={12} md="auto">
            <h3 className="fw-bold text-center text-md-start mb-0">Patient Notes</h3>
          </Col>
          <Col xs={12} md="auto" className="text-center text-md-end">
            <Button
              variant={showForm ? "danger" : "primary"}
              onClick={() => toggleForm()}
              className="w-100 w-md-auto"
            >
              {showForm ? (
                <>
                  <FaTimes className="me-2" /> Cancel
                </>
              ) : (
                <>
                  <FaStickyNote className="me-2" /> Add Note
                </>
              )}
            </Button>
          </Col>
        </Row>

        {showForm && (
          <div className="mb-4">
            <AddNoteForm
              patientId={patientId}
              noteToEdit={selectedNote}
              onNoteAdded={() => {
                fetchNotes();
                toggleForm();
              }}
            />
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
          <Alert variant="warning">No notes found for this patient.</Alert>
        ) : (
          <Row className="g-4">
            {notes.map((note, index) => (
              <Col key={index} xs={12} sm={12} md={6}>
                <Card className="shadow-sm border-0 h-100">
                  <Card.Body>
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-2 gap-2">
                      <h5 className="fw-bold mb-0 d-flex align-items-center">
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

                    <div className="d-flex justify-content-end gap-2 mt-3 flex-wrap">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={() => toggleForm(note)}
                        title="Edit"
                      >
                        <FaEdit />
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => confirmDelete(note)}
                        title="Delete"
                      >
                        <FaTrash />
                      </Button>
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

export default NotesList;
