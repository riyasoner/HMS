import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { confirmAlert } from "react-confirm-alert";
import { Modal, Button, Form } from "react-bootstrap";
import "react-confirm-alert/src/react-confirm-alert.css";
import endpoints from "../../api/endPoints";
import useApi from "../../hooks/useApi";
import { ToastContainer,toast } from "react-toastify";

const ViewPharmacist = () => {
  const [pharmacists, setPharmacist] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 5;
  const { get, del, patch} = useApi();
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState({
    id: "",
    firstName: "",
    lastName: "",
    email: "",
    phoneNo: "",
    gender: "",
    city: "",
    state: "",
    country: "",
    profileImage: "",
    yearsOfExperience: "",
    qualification: "",
   
  });

  const fetchPharmacist = async (page) => {
    try {
      const response = await get(`${endpoints.getPharmacist}?page=${page}&limit=${itemsPerPage}`);
      setPharmacist(response.data);
      console.log(response.data)
      setTotalPages(response.pagination.totalPages);
    } catch (error) {
      console.error("Error fetching pharmacists:", error);
    }
  };

  useEffect(() => {
    fetchPharmacist(currentPage);
  }, [currentPage]);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const deletePharmacist = async (id) => {
    try {
      const response = await del(`${endpoints.deletePharmacist}/${id}`);
      if (response.status) {
        setPharmacist((prev) => prev.filter((item) => item.id !== id));
      }
      toast.success(response.message)
    } catch (error) {
      console.error("Error deleting pharmacist:", error);
      toast.error(error.message)
    }
  };

  const handleDeleteClick = (id) => {
    confirmAlert({
      title: "Confirm Deletion",
      message: "Are you sure you want to delete this pharmacist?",
      buttons: [
        {
          label: "Yes",
          onClick: () => deletePharmacist(id),
        },
        {
          label: "No",
        },
      ],
    });
  };

  const handleEditClick = (pharmacist) => {
    setEditData({ ...pharmacist });
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profileImage") {
      setEditData({ ...editData, [name]: files[0] });
    } else {
      setEditData({ ...editData, [name]: value });
    }
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    Object.entries(editData).forEach(([key, value]) => {
      formData.append(key, value);
    });

    try {
      const response = await patch(`${endpoints.updatePharmacist}/${editData.id}`, formData);
      if (response.status) {
        setShowModal(false);
        fetchPharmacist(currentPage);
        
      }
      toast.success(response.message)
    } catch (error) {
      console.error("Error updating pharmacist:", error);
      toast.error(error.message)
    }
  };

  return (
    <div className="patient-profiles-section mx-4 my-4">
      {/* Table */}
      <div className="container shadow-sm bg-white p-4 rounded-3">
        <div className="row align-items-center justify-content-between header-patient mb-4">
  <div className="col-md-8">
    <h1>Pharmacists Profiles</h1>
    <p>Home / Pharmacy Management / View Pharmacist</p>
  </div>
  <div className="col-md-4 text-md-end text-start mt-3 mt-md-0">
    <button className="btn btn-primary" onClick={() => navigate("/addpharmacist")}>
      + Add Pharmacist
    </button>
  </div>
</div>


        <div className="table-responsive">
          <table className="table table-striped table-hover borderless text-center">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Qualification</th>
                <th>Contact</th>
                <th>City</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {pharmacists.length > 0 ? (
                pharmacists.map((pharmacist) => (
                  <tr key={pharmacist.id}>
                    <td>{pharmacist?.id}</td>
                    <td>{pharmacist?.firstName} {pharmacist?.lastName}</td>
                    <td>{pharmacist?.email}</td>
                    <td>{pharmacist.qualification}</td>
                    <td>{pharmacist?.phoneNo}</td>
                    <td>{pharmacist?.city}</td>
                    <td>
                      <i className="fa-regular fa-pen-to-square px-2" style={{ color: "purple", cursor: "pointer" }} onClick={() => handleEditClick(pharmacist)}></i>
                      <i className="fa-regular fa-trash-can text-danger" style={{ cursor: "pointer" }} onClick={() => handleDeleteClick(pharmacist.id)}></i>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="8">No pharmacists found</td></tr>                                            
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <nav className="d-flex justify-content-center mt-4">
          <ul className="pagination">
            <li className="page-item mx-2">
              <button className="page-link border-0 text-muted" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>Prev.</button>
            </li>
            {[...Array(totalPages)].map((_, index) => (
              <li className="page-item mx-2" key={index + 1}>
                <button className={`page-link border-0 rounded-3 ${currentPage === index + 1 ? "text-white" : ""}`} onClick={() => handlePageChange(index + 1)} style={{ backgroundColor: currentPage === index + 1 ? "#0096d4" : "#e0e0e0" }}>{index + 1}</button>
              </li>
            ))}
            <li className="page-item mx-2">
              <button className="page-link border-0 text-muted" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton><Modal.Title>Edit Pharmacist</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
  {[
    { label: "First Name", name: "firstName" },
    { label: "Last Name", name: "lastName" },
    { label: "Email", name: "email" },
    { label: "Phone Number", name: "phoneNo" },
    { label: "Gender", name: "gender" },
    { label: "City", name: "city" },
    { label: "State", name: "state" },
    { label: "Country", name: "country" },
    { label: "Qualification", name: "qualification" },
    { label: "Years of Experience", name: "yearsOfExperience" },
   
  ].map(({ label, name, type = "text" }) => (
    <Form.Group className="mb-3" controlId={name} key={name}>
      <Form.Label>{label}</Form.Label>
      <Form.Control
        type={type}
        name={name}
        value={editData[name] || ""}
        onChange={handleChange}
      />
    </Form.Group>
  ))}
  <Form.Group className="mb-3">
    <Form.Label>Profile Image</Form.Label>
    <Form.Control type="file" name="profileImage" onChange={handleChange} />
  </Form.Group>
</Form>

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
          <Button variant="primary" onClick={handleSubmit}>Update</Button>
        </Modal.Footer>
      </Modal>
      <ToastContainer/>
    </div>
  );
};

export default ViewPharmacist;
