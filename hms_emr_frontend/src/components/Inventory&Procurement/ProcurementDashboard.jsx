import React, { useEffect, useState } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";

const ProcurementDashboard = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const { get, post, patch, del } = useApi();

  const [items, setItems] = useState([]);




  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [orderSummary, setOrderSummary] = useState(null)


  useEffect(() => {
    fetchProcurement();
  }, [])
  const [formData, setFormData] = useState({
    vendor_name: "",
    order_date: "",
    delivery_status: "",
    inventory_type: "",
    inventory_id: "",
    quantity: "",
    unit_price: "",
    total_price: "",
  });

  const fetchProcurement = async () => {
    try {
      const res = await get(endpoints.getOrderSummary)
      setOrderSummary(res?.data || {})

    } catch (error) {
      console.log("Error Fetching Procurement Summary", error)

    }
  }

  const openModal = (item) => {
    setSelectedItem(item);
    setFormData({
      vendor_name: item.vendor_name,
      order_date: item.order_date?.split("T")[0],
      delivery_status: item.delivery_status,
      inventory_type: item.inventory_type,
      inventory_id: item.inventory_id,
      quantity: item.quantity,
      unit_price: item.unit_price,
      total_price: item.total_price,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedItem(null);
  };

  const handleUpdateChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdateSubmit = async () => {
    try {
      const response = await patch(endpoints.updateOrder + `/${selectedItem.id}`, formData);
      toast.success(response.message);
      if (response) {
        
        setItems((prev) =>
          prev.map((item) =>
            item.id === selectedItem.id ? { ...item, ...formData } : item
          )
        );
        closeModal();
      }
    } catch (error) {
      toast.error("Failed to update order");
    }
  };



  const handleDelete = async (id) => {
    try {
      const response = await del(endpoints.deleteOrder + `/${id}`);
      if (response) {
        toast.success("Order deleted successfully");
        setItems((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (error) {
      toast.error("Failed to delete order");
    }
  };
  const handleDeleteClick = (id) => {
    confirmAlert({
      title: "Confirm Deletion",
      message: "Are you sure you want to delete this billing?",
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

  useEffect(() => {
    const fetchData = async () => {
      const response = await get(endpoints.getAllOrders);
      setItems(response.data);
    };
    fetchData();
  }, []);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = items.slice(indexOfFirstItem, indexOfLastItem);

  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(items.length / itemsPerPage); i++) {
    pageNumbers.push(i);
  }

  return (
    <>
      <div className="container p-4">
        <div className="bg-white p-4 rounded-3">
          {/* Header Section */}
          <div className="pharmacy-inven flex-wrap d-flex justify-content-between align-items-center">
            <div className="renual-top mt-5 d-flex flex-column">
              <h3 className="fw-bold">Procurement Dashboard</h3>
              <p>Home / Inventory & Procurement / Procurement Dashboard</p>
            </div>

            {/* Search Bar */}
            <div className="col-12 col-md-6 mt-3 mt-md-0 d-flex justify-content-md-end">
              <input
                type="text"
                placeholder="Search..."
                className="form-control"
                style={{
                  width: "100%", // Full width on mobile, fixed width on larger screens
                  maxWidth: "305px",
                  height: "56px",
                  borderRadius: "5px",
                }}
              />
            </div>
          </div>

          {/* Filter Section */}
          <div className="filter-phar mt-4">
            <h3>Filter</h3>
            <hr />
            <div className="row">
              <div className="col-12 col-md-4 mb-3">
                <input
                  type="date"
                  className="form-control"
                  style={{ height: "56px", borderRadius: "5px" }}
                />
              </div>
              <div className="col-12 col-md-4 mb-3">
                <select
                  className="form-control"
                  style={{ height: "56px", borderRadius: "5px" }}
                >
                  <option>Department</option>
                </select>
              </div>
              <div className="col-12 col-md-4 mb-3">
                <select
                  className="form-control"
                  style={{ height: "56px", borderRadius: "5px" }}
                >
                  <option>Vendor</option>
                </select>
              </div>
            </div>
          </div>
          <div className="row mt-4">
            <h3>KPIs</h3>
            <div className="col-12 col-md-6 col-lg-3 mt-2">
              <div
                className="p-3 border shadow-sm d-flex align-items-center"
                style={{ height: "100px", borderRadius: "15px" }}
              >
                <div className="ps-3">
                  <h5 className="fw-semibold mb-0">{orderSummary?.totalOrders || 0}</h5>
                  <p className="mb-0">Total Purchase</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-3 mt-2">
              <div
                className="border p-3  shadow-sm d-flex align-items-center"
                style={{ height: "100px", borderRadius: "15px" }}
              >
                <div className="ps-3">
                  <h5 className="fw-semibold mb-0">{orderSummary?.pendingOrders || 0}</h5>
                  <p className="mb-0">Pending Deliveries</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-3 mt-2">
              <div
                className="p-3 border shadow-sm d-flex align-items-center"
                style={{ height: "100px", borderRadius: "15px" }}
              >
                <div className="ps-3">
                  <h5 className="fw-semibold mb-0">{orderSummary?.completedOrders || 0}</h5>
                  <p className="mb-0">Completed Deliveries</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-3 mt-2">
              <div
                className="border  p-3  shadow-sm d-flex align-items-center"
                style={{ height: "100px", borderRadius: "15px" }}
              >
                <div className="ps-3">
                  <h5 className="fw-semibold mb-0">{orderSummary?.totalExpenditure || 0}</h5>
                  <p className="mb-0">Expenditure</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-3 mt-2">
              <div
                className="border  p-3  shadow-sm d-flex align-items-center"
                style={{ height: "100px", borderRadius: "15px" }}
              >
                <div className="ps-3">
                  <h5 className="fw-semibold mb-0">{orderSummary?.cancelledOrders || 0}</h5>
                  <p className="mb-0">Cancelled Order</p>
                </div>
              </div>
            </div>
          </div>

          {/* Table Section */}
          <div className="table-responsive mt-5">
            <table className="table table-bordered text-center align-middle table-striped">
              <thead className="table-light">
                <tr>
                  <th>Order ID</th>
                  <th>Vendor Name</th>
                  <th>Items Ordered</th>
                  <th>Order Date</th>
                  <th>Delivery Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length==0?(<tr><td colSpan={"6"}>Not Found</td></tr>):(currentItems.map((item, index) => (
                  <tr key={index}>
                    <td>{item.id}</td>
                    <td>{item.vendor_name}</td>
                    <td>{item.inventory_type}</td>
                    <td>{item.order_date?.split("T")[0]}</td>
                    <td style={{ height: "100%" }}>
                      <button
                        className="btn"
                        style={{
                          backgroundColor:
                            item.delivery_status === "pending"
                              ? "#ffe082"
                              : item.delivery_status === "delivered"
                                ? "#81c784"
                                : "#e0e0e0",
                          color: "#000",
                          border: "none",
                          width: "201px",
                          height: "24px",
                          padding: "0",
                          borderRadius: "4px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          marginLeft: "80px",
                        }}
                      >
                        {item.delivery_status}
                      </button>
                    </td>
                    <td>
                      <div className="d-flex justify-content-center gap-2">
                        <button
                          className="btn"
                          style={{
                            border: "none",
                            backgroundColor: "transparent",
                          }}
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModal"
                        >
                          <i
                            className="fa-regular fa-eye"
                            style={{ color: "#0d99ff" }}
                            data-bs-placement="top"
                            title="View"
                          />
                        </button>
                        <button
                          className="btn"
                          style={{ border: "none", backgroundColor: "transparent" }}
                          onClick={() => openModal(item)}
                        >
                          <i className="fa-regular fa-edit" style={{ color: "#0d99ff" }} title="View" />
                        </button>
                        <button
                          className="p-2 rounded hover:bg-red-100 transition"
                          style={{ border: "none", backgroundColor: "transparent" }}
                          onClick={() => handleDeleteClick(item.id)}
                          title="Delete"
                        >
                          <i className="fa-solid fa-trash text-red-500" />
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
            <ul className="pagination justify-content-center flex-wrap">
              <li className="page-item mb-4">
                <a
                  className="page-link text-secondary"
                  href="#"
                  onClick={() => handlePageChange(currentPage - 1)}
                  style={{ border: "none" }}
                >
                  Previ.
                </a>
              </li>
              {pageNumbers.map((num) => (
                <li className="page-item mx-2" key={num}>
                  <a
                    className={`page-link rounded text-dark fw-semibold ${currentPage === num ? "text-white" : ""
                      }`}
                    href="#"
                    onClick={() => handlePageChange(num)}
                    style={{
                      backgroundColor:
                        currentPage === num ? "#0096d4" : "rgb(212, 212, 212)",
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
        {showModal && (
          <div className="modal d-block" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Edit Order</h5>
                  <button type="button" className="btn-close" onClick={closeModal}></button>
                </div>
                <div className="modal-body">
                  {Object.entries(formData).map(([key, value]) => (
                    <div className="mb-3" key={key}>
                      <label htmlFor={key} className="form-label">
                        {key.replace(/_/g, " ").toUpperCase()}
                      </label>
                      <input
                        id={key}
                        type={
                          key.includes("date")
                            ? "date"
                            : key.includes("price") || key.includes("quantity")
                              ? "number"
                              : "text"
                        }
                        name={key}
                        value={value}
                        onChange={handleUpdateChange}
                        className="form-control"
                        placeholder={key.replace(/_/g, " ").toUpperCase()}
                      />
                    </div>
                  ))}
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={closeModal}>Close</button>
                  <button type="button" className="btn btn-primary" onClick={handleUpdateSubmit}>Save changes</button>
                </div>
              </div>
            </div>
          </div>
        )}


      </div>
    </>
  );
};

export default ProcurementDashboard;
