import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import endpoints from "../../api/endPoints";
import useApi from "../../hooks/useApi";
import { toast, ToastContainer } from "react-toastify";

const ChangePasswordModal = ({ show, handleClose}) => {
  const [formValues, setFormValues] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const { patch } = useApi();
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    let newErrors = {};

    if (!formValues.currentPassword) newErrors.currentPassword = "Current Password is required";
    if (!formValues.newPassword) newErrors.newPassword = "New Password is required";
    if (formValues.newPassword.length < 6)
      newErrors.newPassword = "New Password must be at least 6 characters";
    if (formValues.confirmPassword !== formValues.newPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      try {
        const payload = {
          newPassword: formValues?.newPassword,
          oldPassword: formValues?.currentPassword
        }
        const response = await patch(`${endpoints.updatePassword}`, payload);
        handleClose(setFormValues, setErrors); // Close modal after successful validation
        toast.success(response.message)
      }
      catch (err) {
        toast.error(err.message)
      }

    }
  };

  return (<>
    <Modal show={show} onHide={() => handleClose(setFormValues, setErrors)} centered>
      <Modal.Header closeButton>
        <Modal.Title>Change Password</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          {/* Current Password */}
          <Form.Group className="mb-3">
            <Form.Label>Current Password</Form.Label>
            <Form.Control
              type="password"
              name="currentPassword"
              value={formValues.currentPassword}
              onChange={handleChange}
              isInvalid={!!errors.currentPassword}
            />
            <Form.Control.Feedback type="invalid">{errors.currentPassword}</Form.Control.Feedback>
          </Form.Group>

          {/* New Password */}
          <Form.Group className="mb-3">
            <Form.Label>New Password</Form.Label>
            <Form.Control
              type="password"
              name="newPassword"
              value={formValues.newPassword}
              onChange={handleChange}
              isInvalid={!!errors.newPassword}
            />
            <Form.Control.Feedback type="invalid">{errors.newPassword}</Form.Control.Feedback>
          </Form.Group>

          {/* Confirm Password */}
          <Form.Group className="mb-3">
            <Form.Label>Confirm Password</Form.Label>
            <Form.Control
              type="password"
              name="confirmPassword"
              value={formValues.confirmPassword}
              onChange={handleChange}
              isInvalid={!!errors.confirmPassword}
            />
            <Form.Control.Feedback type="invalid">{errors.confirmPassword}</Form.Control.Feedback>
          </Form.Group>

          {/* Buttons */}
          <div className="d-flex justify-content-end">
            <Button variant="secondary" onClick={() => handleClose(setFormValues, setErrors)} className="me-2">
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Change Password
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  </>
  );
};

export default ChangePasswordModal;
