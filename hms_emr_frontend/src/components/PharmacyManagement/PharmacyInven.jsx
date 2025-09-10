import React, { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";

const PharmacyInven = () => {
  const [inventoryItems, setInventoryItems] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const itemsPerPage = 5;
  const navigate = useNavigate();
  const { get, del, patch } = useApi();

  const fetchInventoryItems = async () => {
    let query = `${endpoints.getAllInventoryItem}?`;

    if (search) query += `search=${search}&`;
    if (status) query += `status=${status}&`;
    if (expiryDate) query += `expiryDate=${expiryDate}&`;

    const response = await get(query);
    if (response?.data) {
      setInventoryItems(response.data);
    }
  };

  useEffect(() => {
    fetchInventoryItems();
  }, [search, status, expiryDate]);

  const handleDelete = async (id) => {
    try {
      await del(`${endpoints.deleteInventoryItem}/${id}`);
      fetchInventoryItems();
      toast.success("Item Deleted Successfully")

    } catch (error) {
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
          onClick: () => handleDelete(id),
        },
        {
          label: "No",
        },
      ],
    });
  };
  const handleEdit = (item) => {
    setSelectedItem({ ...item });
  };

  const handleModalClose = () => setSelectedItem(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSelectedItem((prev) => ({ ...prev, [name]: value }));
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = inventoryItems.slice(indexOfFirstItem, indexOfLastItem);

  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(inventoryItems.length / itemsPerPage); i++) {
    pageNumbers.push(i);
  }
  const handleUpdate = async () => {
    try {
      await patch(`${endpoints.updateInventoryItem}/${selectedItem.id}`, selectedItem);
      fetchInventoryItems();
      handleModalClose();
      toast.success("Updated Successfully")

    } catch (error) {
      toast.error(error.message)
    }

  };

  return (
    <div className="container p-4">
      <div className="pharmac-inven-section mb-4 border-secondary bg-white rounded-3 shadow">
        <div className="bg-white p-4 rounded-3">
          <div className="pharmacy-inventory row">
            <div className="col-12 col-md-6 mt-3">
              <h3 className="fw-bold">Pharmacy Inventory Control</h3>
              <p>Home / Pharmacy Management / Pharmacy Inventory Control</p>
            </div>

            <div className="col-12 col-md-4 mt-3 text-md-end">
              <input
                type="text"
                placeholder="Search by Name or Batch..."
                className="form-control"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="col-12 col-md-2 mt-3">
              <button
                className="btn btn-primary w-100"
                onClick={() => navigate("/addinventory")}
              >
                Add Inventory
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="row mt-4 g-3">
            <div className="col-lg-4 col-md-6 col-12">
              <input
                type="date"
                className="form-control"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
              />
            </div>

            <div className="col-lg-4 col-md-6 col-12">
              <select
                className="form-control"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">Select Status</option>
                <option value="available">Available</option>
                <option value="expired">Expired</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="table-responsive mt-5">
            <table className="table table-bordered text-center align-middle table-striped">
              <thead className="table-light">
                <tr>
                  <th>Medication Name</th>
                  <th>Batch Number</th>
                  <th>Stock Quantity</th>
                  <th>Expiry Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length===0?(<tr><td colSpan={"6"}>Not Found</td></tr>):( currentItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.medicationName?.trim()}</td>
                    <td>{item.batchNumber}</td>
                    <td>{item.stockQuantity}</td>
                    <td>{new Date(item.expiryDate).toLocaleDateString()}</td>
                    <td>{item.status}</td>
                    <td>
                      <div className="d-flex justify-content-center gap-2">
                        <button
                          className="btn  btn-sm"
                          onClick={() => handleEdit(item)}
                          style={{ color: "purple", cursor: "pointer" }}
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button
                          className="btn  btn-sm"
                          onClick={() => handleDeleteClick(item.id)}
                        >
                          <i className="fas fa-trash-alt" style={{color:"red"}}></i>
                        </button>
                      </div>
                    </td>

                  </tr>
                )))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <nav aria-label="Page navigation" className="mt-4">
            <ul className="pagination justify-content-center flex-wrap gap-2">
              <li className="page-item">
                <a
                  className="page-link"
                  href="#"
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  Prev
                </a>
              </li>
              {pageNumbers.map((num) => (
                <li key={num} className="page-item">
                  <a
                    className={`page-link ${num === currentPage ? "bg-primary text-white" : ""
                      }`}
                    href="#"
                    onClick={() => setCurrentPage(num)}
                  >
                    {num}
                  </a>
                </li>
              ))}
              <li className="page-item">
                <a
                  className="page-link"
                  href="#"
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <Modal show={!!selectedItem} onHide={handleModalClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Inventory Item</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedItem && (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Medication Name</Form.Label>
                <Form.Control
                  name="medicationName"
                  value={selectedItem.medicationName}
                  onChange={handleInputChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Batch Number</Form.Label>
                <Form.Control
                  name="batchNumber"
                  value={selectedItem.batchNumber}
                  onChange={handleInputChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Stock Quantity</Form.Label>
                <Form.Control
                  name="stockQuantity"
                  type="number"
                  value={selectedItem.stockQuantity}
                  onChange={handleInputChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Expiry Date</Form.Label>
                <Form.Control
                  name="expiryDate"
                  type="date"
                  value={selectedItem.expiryDate?.split("T")[0]}
                  onChange={handleInputChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Status</Form.Label>
                <Form.Select
                  name="status"
                  value={selectedItem.status}
                  onChange={handleInputChange}
                >
                  <option value="">Select</option>
                  <option value="available">Available</option>
                  <option value="expired">Expired</option>
                </Form.Select>
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleModalClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleUpdate}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default PharmacyInven;
