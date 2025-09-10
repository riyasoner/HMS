import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import endpoints from "../../api/endPoints";
import useApi from "../../hooks/useApi";

const AddAvailability = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { get, post, patch } = useApi();
  const availabilityId = location.state?.availabilityId || null;

  const [message, setMessage] = useState({ type: "", text: "" });
  const [formData, setFormData] = useState({
    startTime: "",
    endTime: "",
    breakStart: "",
    breakEnd: "",
    slotDuration: "",
    isAvailable: true,
    offDays: [],
  });

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  useEffect(() => {
    if (availabilityId) {
      fetchAvailability(availabilityId);
    }
  }, [availabilityId]);

  const fetchAvailability = async (id) => {
    try {
      const response = await get(`${endpoints.getAvailabilityById}/${id}`);
      if (response.status && response.data?.length > 0) {
        setFormData(response.data[0]);
      }
    } catch (error) {
      console.error("Error fetching availability:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "offDays") {
      const updatedOffDays = checked
        ? [...(formData.offDays || []), value]
        : (formData.offDays || []).filter((day) => day !== value);
      setFormData({ ...formData, offDays: updatedOffDays });
    } else {
      setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      startTime: formData.startTime,
      endTime: formData.endTime,
      breakStart: formData.breakStart || null,
      breakEnd: formData.breakEnd || null,
      slotDuration: parseInt(formData.slotDuration, 10),
      isAvailable: formData.isAvailable,
      offDays: formData.offDays || [],
    };

    try {
      let response;
      if (availabilityId) {
        // Update availability if ID is present
        response = await patch(`${endpoints.updateAvailability}/${availabilityId}`, payload);
      } else {
        // Create new availability
        response = await post(endpoints.addAvailability, payload);
      }

      if (response.status) {
        setMessage({ type: "success", text: response.message || "Availability saved successfully!" });
        setTimeout(() => navigate("/docterdetail"), 2000);
      } else {
        setMessage({ type: "error", text: "Failed to save availability" });
      }
    } catch (error) {
      console.error("Error saving availability:", error);
      setMessage({ type: "error", text: "An error occurred. Please try again." });
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold">{availabilityId ? "Edit Doctor Availability" : "Set Doctor Availability"}</h2>

        {message.text && (
          <div className={`alert ${message.type === "success" ? "alert-success" : "alert-danger"}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Start Time</label>
              <input type="time" className="form-control" name="startTime" value={formData.startTime} onChange={handleChange} required />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">End Time</label>
              <input type="time" className="form-control" name="endTime" value={formData.endTime} onChange={handleChange} required />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Break Start Time</label>
              <input type="time" className="form-control" name="breakStart" value={formData.breakStart} onChange={handleChange} />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Break End Time</label>
              <input type="time" className="form-control" name="breakEnd" value={formData.breakEnd} onChange={handleChange} />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Slot Duration (Minutes)</label>
            <input type="number" className="form-control" name="slotDuration" value={formData.slotDuration} onChange={handleChange} min="5" step="5" required />
          </div>
          {availabilityId && (
            <div className="mb-3">
              <label className="form-label">Available</label>
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="isAvailable"
                  name="isAvailable"
                  checked={formData.isAvailable}
                  onChange={handleChange}
                />
                <label className="form-check-label" htmlFor="isAvailable">
                  Doctor is Available
                </label>
              </div>
            </div>
          )}

          <div className="mb-3">
            <label className="form-label">Off Days</label>
            <div className="row">
              {daysOfWeek.map((day) => (
                <div key={day} className="col-md-3">
                  <input
                    type="checkbox"
                    id={day}
                    name="offDays"
                    value={day}
                    checked={Array.isArray(formData.offDays) && formData.offDays.includes(day)}
                    onChange={handleChange}
                  />
                  <label htmlFor={day} className="ms-2">{day}</label>
                </div>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn-primary">{availabilityId ? "Update Availability" : "Save Availability"}</button>
          <button type="button" className="btn btn-secondary ms-2" onClick={() => navigate(-1)}>Cancel</button>
        </form>
      </div>
    </div>
  );
};

export default AddAvailability;
