import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Modal, Button, Form } from "react-bootstrap";
import useUserType from "../../service/getUserType";
const InventoryManagement = () => {
  const userType = useUserType();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [inventoryItems, setInventoryItems] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [formData, setFormData] = useState({
    itemName: "",
    quantity: "",
    reorderThreshold: "",
    unit: "",
    status: ""
  });

  const { get, patch } = useApi();

  // ✅ Fetch Inventory Items
  const fetchInventory = async (page = 1) => {
    try {
      const response = await get(
        `${endpoints.getAllInventory}?page=${page}&limit=${itemsPerPage}&search=${search}`
      );

      if (response.status) {
        setInventoryItems(response.data);
        setTotalPages(response.pagination.totalPages);
        setCurrentPage(response.pagination.currentPage);
      } else {
        console.log("Failed to fetch inventory items.");
      }
    } catch (error) {
      console.error("Error fetching inventory:", error);
   
    }
  };

  // ✅ Handle Pagination
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    fetchInventory(pageNumber);
  };

  // ✅ Search on typing
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    fetchInventory(1);
  };

  // ✅ Open Modal with Inventory Details
  const handleEditInventory = (item) => {
    setSelectedItem(item);
    setFormData({
      itemName: item.itemName,
      quantity: item.quantity,
      reorderThreshold: item.reorderThreshold,
      unit: item.unit,
      status: item.status,
    });
    setShowModal(true);
  };

  // ✅ Close Modal
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedItem(null);
  };

  // ✅ Handle Form Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ✅ Save Changes
  const handleSaveChanges = async () => {
    try {
      const response = await patch(`${endpoints.updateInventory}/${selectedItem.id}`, formData);
      if (response.status) {
        toast.success("Inventory updated successfully!");
        fetchInventory(currentPage);
        handleCloseModal();
      } else {
        toast.error("Failed to update inventory.");
      }
    } catch (error) {
      console.error("Error updating inventory:", error);
      toast.error("Something went wrong.");
    }
  };

  useEffect(() => {
    fetchInventory(currentPage);
  }, [currentPage, itemsPerPage]);

  return (
    <>
      <ToastContainer />
      <div className="container p-4">
        <div className="bg-white p-4 rounded-3">

          {/* ✅ Header Section */}
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2 className="fw-bold">
                {userType === "admin" ? "Inventory Request" : "Inventory Management"}
              </h2>
              <small className="text-muted">
                Home / Laboratory and Diagnostic / {userType === "admin" ? "Inventory Request" : "Inventory Management"}
              </small>
            </div>

            <div className="d-flex align-items-center ">
              <input
                type="text"
                className="form-control me-3"
                placeholder="Search by Name, Type, or Label..."
                value={search}
                onChange={handleSearchChange}
                style={{ maxWidth: "400px", height: "36px" }}
              />

              <button
                className="btn btn-primary "
                onClick={() => navigate("/labmodule/addInventory")}   // ✅ Direct navigation
                style={{ fontSize: "14px",width:"80%" }}
              >
                <i className="fa-solid fa-plus me-2"></i> Add Inventory
              </button>
            </div>
          </div>

          {/* ✅ Table Section */}
          <div className="table-responsive mt-4">
            <table className="table table-hover table-striped">
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Stock Level</th>
                  <th>Reorder Threshold</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {inventoryItems.length > 0 ? (
                  inventoryItems.map((item) => (
                    <tr key={item.id}>
                      <td>{item.itemName}</td>
                      <td>{item.quantity} {item.unit}</td>
                      <td>{item.reorderThreshold} {item.unit}</td>
                      <td>
                        <span
                          className={`badge ${item.status === "low_stock"
                            ? "bg-warning"
                            : item.status === "out_of_stock"
                              ? "bg-danger"
                              : "bg-success"
                            }`}
                        >
                          {item.status.replace("_", " ").toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => handleEditInventory(item)}
                        >
                          <i className="fa-solid fa-pen-to-square"></i> Edit
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center">No inventory items found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* ✅ Pagination */}
          <nav className="d-flex justify-content-center mt-4">
            <ul className="pagination">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  Prev
                </button>
              </li>

              {[...Array(totalPages)].map((_, index) => (
                <li
                  key={index}
                  className={`page-item ${currentPage === index + 1 ? "active" : ""}`}
                >
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(index + 1)}
                  >
                    {index + 1}
                  </button>
                </li>
              ))}

              <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* ✅ Edit Inventory Modal */}
      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Inventory</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Item Name</Form.Label>
              <Form.Control
                type="text"
                name="itemName"
                value={formData.itemName}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Quantity</Form.Label>
              <Form.Control
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Reorder Threshold</Form.Label>
              <Form.Control
                type="number"
                name="reorderThreshold"
                value={formData.reorderThreshold}
                onChange={handleChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSaveChanges}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default InventoryManagement;
