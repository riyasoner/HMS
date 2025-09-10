import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import useUserType from "../../service/getUserType";

const LabInventory = () => {
  const navigate = useNavigate();
  const { post ,get } = useApi();
  const userType = useUserType();
  const statusOptions = ['available', 'in_use', 'maintenance', 'faulty', 'low_stock', 'out_of_stock'];
  const itemTypeOptions = ['equipment', 'reagent', 'consumable'];
  const [labs, setLabs] = useState([]);  

  const [formData, setFormData] = useState({
    itemName: "",
    itemType: "",
    description: "",
    label: "",
    quantity: "",
    reorderThreshold: "",
    unit: "",
    status: "available",
    labId: ""
  });

  const [errors, setErrors] = useState({});

  // ✅ Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // ✅ Form validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.itemName.trim()) newErrors.itemName = "Item name is required";
    if (!formData.itemType.trim()) newErrors.itemType = "Item type is required";
    if (!formData.quantity || formData.quantity <= 0)
      newErrors.quantity = "Quantity must be greater than 0";
    if (!formData.reorderThreshold || formData.reorderThreshold < 0)
      newErrors.reorderThreshold = "Reorder threshold must be positive";
    if (!formData.unit.trim()) newErrors.unit = "Unit is required";
    if (userType === "admin" && !formData.labId) {
      newErrors.labId = "Lab is required for admin users";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ API call to submit form data
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      try {
        const response = await post(endpoints.addInventory, formData);

        if (response.status) {
          toast.success(response.message || "Inventory Item Added Successfully!");

          // ✅ Reset form on successful submission
          setFormData({
            itemName: "",
            itemType: "",
            description: "",
            label: "",
            quantity: "",
            reorderThreshold: "",
            unit: "",
            status: "available",
            labId: ""

          });

          setErrors({});
          navigate("/inventorymanagement");  // ✅ Navigate back after successful submission
        } else {
          toast.error(response.message || "Failed to add inventory. Please try again.");
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        toast.error("Something went wrong. Please try again.");
      }
    } else {
      console.error("Please fix the errors before submitting.");
    }
  };
  useEffect(() => {
    const fetchLabs = async () => {
      if (userType === "admin") {
        try {
          const response = await get(endpoints.getAllLabs);
          if (response.status) {
            setLabs(response.data || []);
          } else {
            toast.error("Failed to fetch labs.");
          }
        } catch (error) {
          console.error("Error fetching labs:", error);
          toast.error("Failed to load labs.");
        } finally {
          setLoading(false);
        }
      }
    };
    fetchLabs();
  }, [userType]);

  return (
    <div className="container mt-5">
      <ToastContainer />

      {/* ✅ Top Section with Back Button and Heading */}
      <div className="card shadow-lg p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Add Lab Inventory </h2>
          <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
            <i className="fa-solid fa-arrow-left me-2"></i> Back
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            {/* Lab Selection for Admin */}
            {userType === "admin" && (
              <div className="col-md-6">
                <label className="form-label">Select Lab</label>
                <select
                  className={`form-select ${errors.labId ? "is-invalid" : ""}`}
                  name="labId"
                  value={formData.labId}
                  onChange={handleChange}
                >
                  <option value="">Select Lab</option>
                  {labs.map((lab) => (
                    <option key={lab.id} value={lab.id}>
                      {lab.labName} - {lab.labType}
                    </option>
                  ))}
                </select>
                {errors.labId && (
                  <div className="invalid-feedback">{errors.labId}</div>
                )}
              </div>
            )}


            {/* Item Name */}
            <div className="col-md-6">
              <label className="form-label">Item Name</label>
              <input
                type="text"
                className={`form-control ${errors.itemName ? "is-invalid" : ""}`}
                name="itemName"
                value={formData.itemName}
                onChange={handleChange}
              />
              {errors.itemName && (
                <div className="invalid-feedback">{errors.itemName}</div>
              )}
            </div>

            {/* Item Type Dropdown */}
            <div className="col-md-6">
              <label className="form-label">Item Type</label>
              <select
                className={`form-select ${errors.itemType ? "is-invalid" : ""}`}
                name="itemType"
                value={formData.itemType}
                onChange={handleChange}
              >
                <option value="">Select Item Type</option>
                {itemTypeOptions.map((type) => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
              {errors.itemType && (
                <div className="invalid-feedback">{errors.itemType}</div>
              )}
            </div>

            {/* Description */}
            <div className="col-md-12">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                name="description"
                rows="3"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            {/* Label */}
            <div className="col-md-6">
              <label className="form-label">Label</label>
              <input
                type="text"
                className="form-control"
                name="label"
                value={formData.label}
                onChange={handleChange}
              />
            </div>

            {/* Quantity */}
            <div className="col-md-6">
              <label className="form-label">Quantity</label>
              <input
                type="number"
                className={`form-control ${errors.quantity ? "is-invalid" : ""}`}
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
              />
              {errors.quantity && (
                <div className="invalid-feedback">{errors.quantity}</div>
              )}
            </div>

            {/* Reorder Threshold */}
            <div className="col-md-6">
              <label className="form-label">Reorder Threshold</label>
              <input
                type="number"
                className={`form-control ${errors.reorderThreshold ? "is-invalid" : ""}`}
                name="reorderThreshold"
                value={formData.reorderThreshold}
                onChange={handleChange}
              />
              {errors.reorderThreshold && (
                <div className="invalid-feedback">{errors.reorderThreshold}</div>
              )}
            </div>

            {/* Unit */}
            <div className="col-md-6">
              <label className="form-label">Unit</label>
              <input
                type="text"
                className={`form-control ${errors.unit ? "is-invalid" : ""}`}
                name="unit"
                value={formData.unit}
                onChange={handleChange}
              />
              {errors.unit && (
                <div className="invalid-feedback">{errors.unit}</div>
              )}
            </div>

            {/* Status Dropdown */}
            <div className="col-md-6">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* ✅ Submit and Reset Buttons */}
          <div className="d-flex justify-content-end mt-4">
            <button type="submit" className="btn btn-primary px-4 me-2">
              Submit
            </button>
            <button
              type="button"
              className="btn btn-secondary px-4"
              onClick={() => {
                setFormData({
                  itemName: "",
                  itemType: "",
                  description: "",
                  label: "",
                  quantity: "",
                  reorderThreshold: "",
                  unit: "",
                  status: "available",
                });
                setErrors({});
              }}
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LabInventory;
