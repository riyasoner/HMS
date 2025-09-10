import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useApi from "../../../hooks/useApi";
import endPoints from "../../../api/endPoints";
import useUserType from "../../../service/getUserType";

const AddReferral = () => {
    const navigate = useNavigate();
    const { post, get } = useApi();
    const userType = useUserType();

    const [doctors, setDoctors] = useState([]);
    const [formData, setFormData] = useState({
        patientId: "",
        referringDoctorId: "",
        referredToDoctorId: "",
        externalProvider: "",
        reason: "",
        status: "pending",
        referralDate: "",
    });

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const response = await get(endPoints.getDoctorsByUserType);  // Assuming you have an endpoint to get doctors
                if (response.status) {
                    setDoctors(response.data);  // Adjust according to your API response structure
                } else {
                    console.error("Failed to fetch doctors.");
                }
            } catch (error) {
                console.error("Error fetching doctors:", error);
            }
        };

        fetchDoctors();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await post(endPoints.createReferral, formData);

            if (response.status) {
                toast.success(response.message || "Referral added successfully!");
                navigate(-1);
            } else {
                toast.error(response.message || "Failed to add referral.");
            }
        } catch (error) {
            console.error("Error adding referral:", error);
            toast.error("Something went wrong.");
        }
    };

    return (
        <div className="container py-5">
            <ToastContainer />

            <div className="card shadow-lg p-5">

                {/* ✅ Back Button */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="fw-bold">Add Referral</h2>
                    <button
                        className="btn btn-outline-warning"
                        onClick={() => navigate(-1)}
                    >
                        <i className="fa-solid fa-arrow-left me-2"></i> Back
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="needs-validation" noValidate>
                    <div className="row g-4">

                        {/* Patient ID */}
                        <div className="col-md-6">
                            <label className="form-label fw-semibold">Patient ID</label>
                            <input
                                type="number"
                                name="patientId"
                                value={formData.patientId}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />
                        </div>

                        {/* Referring Doctor */}
                        {userType === "admin" && (
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Referring Doctor</label>
                                <select
                                    name="referringDoctorId"
                                    value={formData.referringDoctorId}
                                    onChange={handleChange}
                                    className="form-select"
                                    required
                                >
                                    <option value="">Select Doctor</option>
                                    {doctors.map((doctor) => (
                                        <option key={doctor.id} value={doctor.id}>
                                            {doctor.fullName} - {doctor.specialization}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* Referred To Doctor */}
                        <div className="col-md-6">
                            <label className="form-label">Referred To Doctor</label>
                            <select
                                name="referredToDoctorId"
                                value={formData.referredToDoctorId}
                                onChange={handleChange}
                                className="form-select"
                                required
                            >
                                <option value="">Select Doctor</option>
                                {doctors.map((doctor) => (
                                    <option key={doctor.id} value={doctor.id}>
                                        {doctor.fullName} - {doctor.specialization}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* External Provider */}
                        <div className="col-md-6">
                            <label className="form-label">External Provider</label>
                            <input
                                type="text"
                                name="externalProvider"
                                value={formData.externalProvider}
                                onChange={handleChange}
                                className="form-control"
                            />
                        </div>

                        {/* Reason */}
                        <div className="col-12">
                            <label className="form-label fw-semibold">Reason</label>
                            <textarea
                                name="reason"
                                value={formData.reason}
                                onChange={handleChange}
                                rows="4"
                                className="form-control"
                                placeholder="Enter the reason for referral"
                                required
                            />
                        </div>

                        {/* Status */}
                        <div className="col-md-6">
                            <label className="form-label">Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="form-select"
                                required
                            >
                                <option value="pending">Pending</option>
                                <option value="approved">Approved</option>
                                <option value="rejected">Rejected</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>

                        {/* Referral Date */}
                        <div className="col-md-6">
                            <label className="form-label">Referral Date</label>
                            <input
                                type="date"
                                name="referralDate"
                                value={formData.referralDate}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />
                        </div>
                    </div>

                    <div className="d-flex justify-content-end mt-4">
                        <button type="submit" className="btn btn-success me-3">
                            <i className="fa-solid fa-check me-2"></i> Submit
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => navigate("/referrals")}
                        >
                            <i className="fa-solid fa-times me-2"></i> Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddReferral;
