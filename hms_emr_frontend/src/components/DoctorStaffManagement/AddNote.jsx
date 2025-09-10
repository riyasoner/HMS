import React, { useState, useEffect } from "react";
import { Form, Button, Card, Spinner, Alert } from "react-bootstrap";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";

const AddNoteForm = ({ patientId, noteToEdit = null, onNoteAdded }) => {
  const { post, patch, get } = useApi();

  const [formData, setFormData] = useState({
    userId: "",
    title: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [userVerified, setUserVerified] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    if (noteToEdit) {
      setFormData((prev) => ({
        ...prev,
        title: noteToEdit.title || "",
        description: noteToEdit.description || "",
      }));
      setUserVerified(true); // Bypass verification for edit mode
    }
  }, [noteToEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const verifyUser = async () => {
    setVerifying(true);
    setError(null);
    setSuccess(null);
    try {
      const userCheck = await get(`${endpoints.getUserById}/${formData.userId}`);
      if (userCheck?.status) {
        setUserVerified(true);
      } else {
        setError(userCheck.message||"User not found. Please enter a valid User ID.");
        setUserVerified(false);
      }
    } catch (err) {
      setError(err.message||"Error verifying user.");
      console.error("Verification error:", err);
    } finally {
      setVerifying(false);
    }
  };

  const handleSubmit = async (e, noteType = "note") => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        type: noteType,
        patientId,
      };

      const response = noteToEdit
        ? await patch(`${endpoints.updateNote}/${noteToEdit.id}`, payload)
        : await post(endpoints.createNote, payload);

      if (response.status) {
        setSuccess(noteToEdit ? "Note updated successfully!" : "Note added successfully!");
        setFormData({ userId: "", title: "", description: "" });
        setUserVerified(false);
        onNoteAdded && onNoteAdded();
      } else {
        setError("Failed to save.");
      }
    } catch (err) {
      setError("Something went wrong.");
      console.error("Submit error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-sm border-0 mb-4">
      <Card.Body>
        <h5 className="fw-bold mb-3">{noteToEdit ? "Edit Note" : "Add New Note"}</h5>
        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        {/* User ID Verification */}
        <Form.Group className="mb-3">
          <Form.Label>Your ID</Form.Label>
          <div className="d-flex gap-2">
            <Form.Control
              type="text"
              name="userId"
              value={formData.userId}
              onChange={handleChange}
              placeholder="Enter User ID"
              disabled={noteToEdit}
            />
            {!noteToEdit && !userVerified && (
              <Button onClick={verifyUser} disabled={verifying || !formData.userId}>
                {verifying ? "Verifying..." : "Verify"}
              </Button>
            )}
            {userVerified && !noteToEdit && <span className="text-success fw-bold">✓ Verified</span>}
          </div>
        </Form.Group>

        {/* Title Field */}
        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            disabled={!userVerified}
            required
          />
        </Form.Group>

        {/* Description Field */}
        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            name="description"
            value={formData.description}
            onChange={handleChange}
            disabled={!userVerified}
            required
          />
        </Form.Group>

        {/* Action Buttons */}
        <div className="d-flex justify-content-end gap-2">
          {!noteToEdit && (
            <Button
              variant="secondary"
              type="button"
              onClick={(e) => handleSubmit(e, "draft")}
              disabled={!userVerified || loading}
            >
              {loading ? "Saving..." : "Save as Draft"}
            </Button>
          )}
          <Button variant="primary" onClick={(e) => handleSubmit(e, "note")} disabled={!userVerified || loading}>
            {loading ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                Saving...
              </>
            ) : noteToEdit ? (
              "Update Note"
            ) : (
              "Add Note"
            )}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default AddNoteForm;
