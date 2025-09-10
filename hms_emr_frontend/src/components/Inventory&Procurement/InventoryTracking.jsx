import React, { useEffect, useState } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { Modal, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";

function InventoryTracking() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const { get, post } = useApi();
  const [items, setItems] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [orderData, setOrderData] = useState({
    vendor_name: "",
    order_date: "",
  
    inventory_type: "",
    inventory_id: "",
    quantity: "",
    unit_price: "",
    total_price: "",
  });

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= Math.ceil(items.length / itemsPerPage)) {
      setCurrentPage(pageNumber);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await get(endpoints.getCombinedInventory);
        setItems(response.data);
        console.log(response.data)
      } catch (error) {
        console.log("Error Fetching Inventory", error);
      }
    };
    fetchData();
  }, []);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = items.slice(indexOfFirstItem, indexOfLastItem);

  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(items.length / itemsPerPage); i++) {
    pageNumbers.push(i);
  }

  const openModal = (item) => {
    setOrderData((prev) => ({
      ...prev,
      inventory_type: item.category,
      inventory_id: item.id,
      quantity:item.quantity,
      delivery_status:"pending"
    }));
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setOrderData({
      vendor_name: "",
      order_date: "",
      delivery_status: "",
      inventory_type: "",
      inventory_id: "",
      quantity: "",
      unit_price: "",
      total_price: "",
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let updatedValue = value;

    // Automatically calculate total price
    if (name === "quantity" || name === "unit_price") {
      const quantity = name === "quantity" ? value : orderData.quantity;
      const unit_price = name === "unit_price" ? value : orderData.unit_price;
      updatedValue = value;
      const total = Number(quantity) * Number(unit_price);
      setOrderData((prev) => ({
        ...prev,
        [name]: updatedValue,
        total_price: total.toFixed(2),
      }));
      return;
    }

    setOrderData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await post(endpoints.createOrder, orderData);
      toast.success("Order placed successfully!");
      handleCloseModal();
    } catch (error) {
      console.log("Order creation failed", error);
    }
  };

  return (
    <>
      <div className="container p-4">
        <div className="bg-white p-4 rounded-3">
          {/* Header */}
          <div className="pharmacy-inven flex-wrap d-flex justify-content-between align-items-center">
            <div className="renual-top mt-5 d-flex flex-column">
              <h3 className="fw-bold">Inventory Tracking</h3>
              <p>Home / Inventory & Procurement / Inventory Tracking</p>
            </div>
            <div className="col-12 col-md-6 mt-3 mt-md-0 d-flex justify-content-md-end">
              <input
                type="text"
                placeholder="Search..."
                className="form-control"
                style={{
                  width: "100%",
                  maxWidth: "305px",
                  height: "56px",
                  borderRadius: "5px",
                }}
              />
            </div>
          </div>

          {/* Table */}
          <div className="table-responsive mt-5">
            <table className="table table-bordered text-center align-middle table-striped">
              <thead className="table-light">
                <tr>
                  <th>Item Name</th>
                  <th>Category</th>
                  <th>Stock Level</th>
                  <th>Reorder Level</th>
                  <th>Expiration Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((item, index) => (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>{item.category}</td>
                    <td>{item.quantity} {item.unit}</td>
                    <td>{item.reorderLevel}</td>
                    <td>{new Date(item.expiryDate).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="btn"
                        style={{
                          backgroundColor: item.status === "Active" ? "#d4edda" : "#f8d7da",
                          color: item.status === "Active" ? "#155724" : "#721c24",
                          border: "none",
                          width: "201px",
                          height: "24px",
                          padding: "0",
                          borderRadius: "4px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          marginLeft: "77px",
                        }}
                      >
                        {item.status}
                      </button>
                    </td>
                    <td>
                      <div className="d-flex justify-content-center gap-2">
                        <button
                          className="btn my-1"
                          onClick={() => openModal(item)}
                          style={{
                            width: "100px",
                            height: "30px",
                            fontSize: "14px",
                            borderRadius: "4px",
                            border: "2px solid #178E25",
                            color: "#178E25",
                          }}
                        >
                          Order Now
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <nav aria-label="Page navigation" className="mt-4">
            <ul className="pagination justify-content-center flex-wrap">
              <li className="page-item mb-4">
                <a
                  className="page-link text-secondary"
                  href="#"
                  onClick={() => handlePageChange(currentPage - 1)}
                  style={{ border: "none" }}
                >
                  Prev.
                </a>
              </li>
              {pageNumbers.map((num) => (
                <li className="page-item mx-2" key={num}>
                  <a
                    className={`page-link rounded text-dark fw-semibold ${currentPage === num ? "text-white" : ""}`}
                    href="#"
                    onClick={() => handlePageChange(num)}
                    style={{
                      backgroundColor: currentPage === num ? "#0096d4" : "rgb(212, 212, 212)",
                    }}
                  >
                    {num}
                  </a>
                </li>
              ))}
              <li className="page-item">
                <a
                  className="page-link text-secondary"
                  href="#"
                  onClick={() => handlePageChange(currentPage + 1)}
                  style={{ border: "none" }}
                >
                  Next
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Order Modal */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Place Order</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Vendor Name</Form.Label>
              <Form.Control type="text" name="vendor_name" value={orderData.vendor_name} onChange={handleInputChange} required />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Order Date</Form.Label>
              <Form.Control type="date" name="order_date" value={orderData.order_date} onChange={handleInputChange} required />
            </Form.Group>

           

            <Form.Group className="mb-3">
              <Form.Label>Inventory Type</Form.Label>
              <Form.Control type="text" name="inventory_type" value={orderData.inventory_type} readOnly />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Inventory ID</Form.Label>
              <Form.Control type="text" name="inventory_id" value={orderData.inventory_id} readOnly />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Quantity</Form.Label>
              <Form.Control type="number" name="quantity" value={orderData.quantity} onChange={handleInputChange} required />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Unit Price</Form.Label>
              <Form.Control type="number" name="unit_price" value={orderData.unit_price} onChange={handleInputChange} required />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Total Price</Form.Label>
              <Form.Control type="number" name="total_price" value={orderData.total_price} readOnly />
            </Form.Group>

            <div className="d-flex justify-content-end">
              <Button variant="secondary" onClick={handleCloseModal} className="me-2">
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Place Order
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default InventoryTracking;
