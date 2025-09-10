import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";

const Staff = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedStaff, setSelectedStaff] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [showAttendanceModel, setShowAttendanceModel] = useState(false);
    const [staffList, setStaffList] = useState([]);
    const [pagination, setPagination] = useState({
        totalItems: 0,
        totalPages: 1,
        currentPage: 1,
        pageSize: 10,
    });

    const { get, del, post } = useApi();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        staffId: "",
        date: new Date().toISOString().split('T')[0],
        status: '',
        inTime: '',
        outTime: '',
        remarks: '',
    });

    const fetchStaff = async (page = 1, search = "") => {
        try {
            const response = await get(`${endpoints.getAllStaff}?page=${page}&size=${pagination.pageSize}&search=${search}`);
            setStaffList(response.data || []);
            setPagination(response.pagination);
        } catch (error) {
            console.error(error.message || "Failed to fetch staff data");
        }
    };

    useEffect(() => {
        fetchStaff(pagination.currentPage, searchTerm);
    }, [pagination.currentPage, searchTerm]);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= pagination.totalPages) {
            setPagination((prev) => ({ ...prev, currentPage: page }));
        }
    };

    const handleViewStaff = (staff) => {
        setSelectedStaff(staff);
        setShowModal(true);
    };

    const deleteStaff = async (id) => {
        try {
            const res = await del(`${endpoints.deleteStaff}/${id}`);
            toast.success(res.message);
            setStaffList((prev) => prev.filter((s) => s.id !== id));
        } catch (error) {
            toast.error(error.message);
        }
    };

    const handleDeleteClick = (id) => {
        confirmAlert({
            title: "Confirm Deletion",
            message: "Are you sure you want to delete this staff member?",
            buttons: [
                {
                    label: "Yes",
                    onClick: () => deleteStaff(id),
                },
                { label: "No" },
            ],
        });
    };

    const openModal = (staffId) => {
        setFormData({
            staffId,
            date: new Date().toISOString().split('T')[0],
            status: '',
            inTime: '',
            outTime: '',
            remarks: '',
        });
        setShowAttendanceModel(true);
    };

    const handleSubmitAttendance = async () => {
        try {
            const res = await post(endpoints.addAttendance, formData);
            toast.success(res.message);
            setShowAttendanceModel(false);
        } catch (err) {
            toast.error(err.message || "Failed to submit attendance");
        }
    };

    return (
        <div className="container p-4">
            <div className="bg-white p-4 rounded-3">
                <div className="d-flex flex-wrap justify-content-between align-items-start mt-5">
                    <div className="col-12 col-md-4 mb-3">
                        <h3 className="fw-bold">Staff Management</h3>
                        <p>Home / HR / Staff Management</p>
                    </div>

                    <div className="col-12 col-md-8 d-flex flex-wrap justify-content-md-end align-items-center gap-3">
                        <button className="btn btn-primary  w-40 w-md-auto" onClick={() => navigate("/addStaff")}>
                            Add Staff
                        </button>
                       
                    </div>
                </div>

                <div className="table-responsive mt-5">
                    <table className="table table-bordered text-center align-middle table-striped">
                        <thead className="table-light">
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Gender</th>
                                <th>DOB</th>
                                <th>Designation</th>
                                <th>Joining Date</th>
                                <th>Status</th>
                                <th>Action</th>
                                <th>Attendance</th>
                            </tr>
                        </thead>
                        <tbody>
                            {staffList.length === 0 ? (
                                <tr>
                                    <td colSpan="10" className="text-center">No staff found.</td>
                                </tr>
                            ) : (
                                staffList.map((staff) => (
                                    <tr key={staff.id}>
                                        <td>{staff.fullName}</td>
                                        <td>{staff.email}</td>
                                        <td>{staff.phone}</td>
                                        <td>{staff.gender}</td>
                                        <td>{new Date(staff.dob).toLocaleDateString()}</td>
                                        <td>{staff.designation}</td>
                                        <td>{new Date(staff.joiningDate).toLocaleDateString()}</td>
                                        <td>
                                            <span className={`badge ${staff.status === "Active" ? "bg-success" : "bg-secondary"}`}>
                                                {staff.status}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="d-flex justify-content-center gap-2">
                                                <button className="btn p-1" title="View" onClick={() => handleViewStaff(staff)}>
                                                    <i className="fa-regular fa-eye text-primary" />
                                                </button>
                                                <button className="btn p-1" title="Edit" onClick={() => navigate(`/editStaff/${staff.id}`)}>
                                                    <i className="fa-regular fa-pen-to-square text-success" />
                                                </button>
                                                <button className="btn p-1" title="Delete" onClick={() => handleDeleteClick(staff.id)}>
                                                    <i className="fa-regular fa-trash-can text-danger" />
                                                </button>
                                            </div>
                                        </td>
                                        <td>
                                            <button className="btn btn-primary w-full" onClick={() => openModal(staff.id)}>
                                                Add Attendance
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <nav aria-label="Page navigation" className="mt-4">
                    <ul className="pagination justify-content-center flex-wrap">
                        <li className={`page-item mb-4 ${pagination.currentPage === 1 ? "disabled" : ""}`}>
                            <button className="page-link text-secondary" onClick={() => handlePageChange(pagination.currentPage - 1)}>
                                Prev
                            </button>
                        </li>
                        {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((num) => (
                            <li key={num} className="page-item mx-1">
                                <button
                                    className={`page-link rounded text-dark fw-semibold ${pagination.currentPage === num ? "text-white" : ""}`}
                                    style={{
                                        backgroundColor: pagination.currentPage === num ? "#0096d4" : "#e0e0e0",
                                    }}
                                    onClick={() => handlePageChange(num)}
                                >
                                    {num}
                                </button>
                            </li>
                        ))}
                        <li className={`page-item mb-4 ${pagination.currentPage === pagination.totalPages ? "disabled" : ""}`}>
                            <button className="page-link text-secondary" onClick={() => handlePageChange(pagination.currentPage + 1)}>
                                Next
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>

            {/* Staff Details Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Staff Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedStaff && (
                        <div>
                            <p><strong>Name:</strong> {selectedStaff.fullName}</p>
                            <p><strong>Email:</strong> {selectedStaff.email}</p>
                            <p><strong>Phone:</strong> {selectedStaff.phone}</p>
                            <p><strong>Gender:</strong> {selectedStaff.gender}</p>
                            <p><strong>DOB:</strong> {new Date(selectedStaff.dob).toLocaleDateString()}</p>
                            <p><strong>Designation:</strong> {selectedStaff.designation}</p>
                            <p><strong>Joining Date:</strong> {new Date(selectedStaff.joiningDate).toLocaleDateString()}</p>
                            <p><strong>Status:</strong> <span className={`badge ms-2 ${selectedStaff.status === "Active" ? "bg-success" : "bg-secondary"}`}>{selectedStaff.status}</span></p>
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
                </Modal.Footer>
            </Modal>

            {/* Attendance Modal */}
            {/* Attendance Modal */}
            <Modal show={showAttendanceModel} onHide={() => setShowAttendanceModel(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Add Attendance</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form onSubmit={(e) => { e.preventDefault(); handleSubmitAttendance(); }}>
                        <div className="mb-3">
                            <label>Date</label>
                            <input type="date" value={formData.date} readOnly className="form-control" />
                        </div>

                        <div className="mb-3">
                            <label>Status</label>
                            <select
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                className="form-control"
                                required
                            >
                                <option value="">Select Status</option>
                                <option value="Present">Present</option>
                                <option value="Absent">Absent</option>
                                <option value="Leave">Leave</option>
                            </select>
                        </div>

                        <div className="mb-3">
                            <label>In Time</label>
                            <input
                                type="time"
                                value={formData.inTime}
                                onChange={(e) => setFormData({ ...formData, inTime: e.target.value })}
                                className="form-control"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label>Out Time</label>
                            <input
                                type="time"
                                value={formData.outTime}
                                onChange={(e) => setFormData({ ...formData, outTime: e.target.value })}
                                className="form-control"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label>Remarks</label>
                            <textarea
                                placeholder="Remarks"
                                value={formData.remarks}
                                onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                                className="form-control"
                            ></textarea>
                        </div>

                        <div className="d-flex justify-content-end gap-2">
                            <Button variant="secondary" onClick={() => setShowAttendanceModel(false)}>Cancel</Button>
                            <Button variant="success" type="submit">Submit</Button>
                        </div>
                    </form>
                </Modal.Body>
            </Modal>

        </div>
    );
};

export default Staff;
