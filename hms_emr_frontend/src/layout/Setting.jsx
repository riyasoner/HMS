import React, { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import useApi from "../hooks/useApi";
import endpoints from "../api/endPoints";
import { toast } from "react-toastify";

const Setting = () => {
  const [hospital, setHospital] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [formData, setFormData] = useState({});
  const { get, patch } = useApi();
  const navigate = useNavigate();

  useEffect(() => {
    fetchHospital();
  }, []);

  const fetchHospital = async () => {
    try {
      const response = await get(endpoints.getHospitalByUserId);
      setHospital(response.data);
      setFormData(response.data); // Pre-fill form
    } catch (error) {
      console.log("Failed to fetch hospital:", error.message);
    }
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    try {
      const response = await patch(`${endpoints.updateHospital}/${hospital.id}`, formData);
      console.log("Update Response:", response.message);
      setShowEditModal(false);
      toast.success(response.message || "Hospital Update Successfully")
      fetchHospital(); // Refresh data
    } catch (error) {
      console.error("Update Failed:", error.message);
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3 shadow">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3 className="fw-bold">Hospital Settings</h3>
            <p className="text-muted">Home / Settings / Hospital Info</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowEditModal(true)}>
            Edit Hospital Info
          </button>
        </div>

        {/* Hospital Info */}
        {hospital ? (
          <div className="row g-4">
            <div className="col-md-6"><strong>Name:</strong> {hospital.name?.trim()}</div>
            <div className="col-md-6"><strong>Email:</strong> {hospital.email}</div>
            <div className="col-md-6"><strong>Contact Number:</strong> {hospital.contactNumber?.trim()}</div>
            <div className="col-md-6">
              <strong>Website:</strong>{" "}
              <a href={hospital.website?.trim()} target="_blank" rel="noreferrer">{hospital.website?.trim()}</a>
            </div>
            <div className="col-md-6"><strong>Location:</strong> {hospital.location?.trim()}</div>
            <div className="col-md-6"><strong>Established Year:</strong> {hospital.establishedYear}</div>
            <div className="col-md-6"><strong>Type:</strong> {hospital.hospitalType?.trim()}</div>
            <div className="col-md-6"><strong>Capacity:</strong> {hospital.capacity}</div>
            <div className="col-md-6"><strong>Total Doctors:</strong> {hospital.totalDoctor}</div>
            <div className="col-md-6"><strong>Departments:</strong> {hospital.departmentCount}</div>
            <div className="col-md-6"><strong>Status:</strong> {hospital.status?.trim()}</div>
            <div className="col-md-12">
              <strong>Specializations:</strong> {hospital.specializations?.split(",").join(", ")}
            </div>
          </div>
        ) : (
          <p>Loading hospital details...</p>
        )}
      </div>

      {/* Modal for Editing */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Hospital Info</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Hospital Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name || ""}
                onChange={handleEditChange}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email || ""}
                onChange={handleEditChange}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Contact Number</Form.Label>
              <Form.Control
                type="text"
                name="contactNumber"
                value={formData.contactNumber || ""}
                onChange={handleEditChange}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Website</Form.Label>
              <Form.Control
                type="text"
                name="website"
                value={formData.website || ""}
                onChange={handleEditChange}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                name="location"
                value={formData.location || ""}
                onChange={handleEditChange}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Established Year</Form.Label>
              <Form.Control
                type="number"
                name="establishedYear"
                value={formData.establishedYear || ""}
                onChange={handleEditChange}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Type</Form.Label>
              <Form.Control
                type="text"
                name="hospitalType"
                value={formData.hospitalType || ""}
                onChange={handleEditChange}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Capacity</Form.Label>
              <Form.Control
                type="number"
                name="capacity"
                value={formData.capacity || ""}
                onChange={handleEditChange}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Total Doctors</Form.Label>
              <Form.Control
                type="number"
                name="totalDoctor"
                value={formData.totalDoctor || ""}
                onChange={handleEditChange}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Departments</Form.Label>
              <Form.Control
                type="number"
                name="departmentCount"
                value={formData.departmentCount || ""}
                onChange={handleEditChange}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Status</Form.Label>
              <Form.Select
                name="status"
                value={formData.status || "active"}
                onChange={handleEditChange}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Specializations</Form.Label>
              <Form.Control
                type="text"
                name="specializations"
                value={formData.specializations || ""}
                onChange={handleEditChange}
              />
              <Form.Text className="text-muted">
                Separate multiple by commas (e.g. Cardiology,Neurology)
              </Form.Text>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleUpdate}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Setting;
