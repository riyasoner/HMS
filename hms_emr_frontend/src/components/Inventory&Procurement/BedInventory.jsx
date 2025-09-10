import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";
import { Modal, Box, Typography, FormControl, InputLabel, Select, MenuItem, Button } from "@mui/material";


const BedInventory = () => {
    const [beds, setBeds] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [pagination, setPagination] = useState({
        totalItems: 0,
        totalPages: 1,
        currentPage: 1,
        pageSize: 10,
    });

    const [openModal, setOpenModal] = useState(false);
    const [selectedBed, setSelectedBed] = useState(null);
    const [statusUpdate, setStatusUpdate] = useState("");
    const [openAssignModal, setAssignOpenModal] = useState(false);
    const [selectedAssignBed, setSelectedAssignBed] = useState(null);
    const [patient, setPatient] = useState([])


    const { get, del, patch, post } = useApi();
    const navigate = useNavigate();

    const fetchBeds = async (page = 1, search = "") => {
        try {
            const response = await get(
                `${endpoints.getAllBeds}?page=${page}&size=${pagination.pageSize}&search=${search}`
            );
            setBeds(response.data || []);
            setPagination((prev) => ({
                ...prev,
                totalItems: response.totalBeds,
                totalPages: response.totalPages,
                currentPage: response.currentPage,
            }));
        } catch (error) {
            toast.error(error.message || "Failed to fetch beds");
        }
    };

    // useEffect(()=>{
    //     const fetchPatient=async()=>{
    //         try {
    //             const response=await get(endpoints.getAllPatients)
    //             setPatient(response.data)



    //         } catch (error) {
    //             console.log("Error Fetching Patient",error)

    //         }

    //     }
    //     fetchPatient();
    // },[])

    useEffect(() => {
        fetchBeds(pagination.currentPage, searchTerm);
    }, [pagination.currentPage]);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= pagination.totalPages) {
            setPagination((prev) => ({ ...prev, currentPage: page }));
        }
    };

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        setPagination((prev) => ({ ...prev, currentPage: 1 }));
        fetchBeds(1, value);
    };

    const deleteBed = async (id) => {
        try {
            const res = await del(`${endpoints.deleteBed}/${id}`);
            toast.success(res.message);
            setBeds((prev) => prev.filter((item) => item.id !== id));
        } catch (error) {
            toast.error(error.message);
        }
    };

    const handleDeleteClick = (id) => {
        confirmAlert({
            title: "Confirm Deletion",
            message: "Are you sure you want to delete this bed?",
            buttons: [
                {
                    label: "Yes",
                    onClick: () => deleteBed(id),
                },
                {
                    label: "No",
                },
            ],
        });
    };



    const handleOpenModal = (bed) => {
        setSelectedBed(bed);
        setStatusUpdate(bed.status);
        setOpenModal(true);
    };

    const handleCloseModal = () => {
        setOpenModal(false);
        setSelectedBed(null);
        setStatusUpdate("");
    };

    const handleStatusChange = (event) => {
        setStatusUpdate(event.target.value);
    };

    const handleUpdateStatus = async () => {
        if (!selectedBed) return;

        try {
            const payload = { status: statusUpdate };
            const res = await patch(`${endpoints.updateBedStatus}/${selectedBed.id}`, payload);
            toast.success(res.message || "Status updated successfully");
            handleCloseModal();
            fetchBeds(pagination.currentPage, searchTerm); // refresh table
        } catch (error) {
            toast.error(error.message || "Failed to update status");
        }
    };

    const handleOpenAssignModal = (bed) => {
        setSelectedAssignBed(bed);
        setAssignOpenModal(true);
        setAssignForm({
            type: "",
            patientId: "",
            assignedDate: "",
        });
    };

    const handleCloseAssignModal = () => {
        setAssignOpenModal(false);
        setSelectedAssignBed(null);
    };

    const [assignForm, setAssignForm] = useState({
        type: "",
        patientId: "",
        assignedDate: "",
        // roomNumber: ''
    });

    const handleAssignChange = (e) => {
        const { name, value } = e.target;
        setAssignForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleAssignSubmit = async () => {
        if (!selectedAssignBed) return;

        const payload = {
            ...assignForm,
            bedNumber: selectedAssignBed.bedNumber,
            ward: selectedAssignBed.wardNo,
            status: selectedAssignBed.status,
            roomNumber: selectedAssignBed.roomId
        };

        try {
            const response = await post(`${endpoints.assignBed}`, payload); // or post() if you're creating
            toast.success(response.message || "Bed assigned successfully");
            handleCloseAssignModal();
            fetchBeds(pagination.currentPage, searchTerm);
        } catch (error) {
            toast.error(error.message || "Failed to assign bed");
        }
    };



    return (
        <div className="container p-4">
            <div className="bg-white p-4 rounded-3">
                {/* Header */}
                <div className="d-flex flex-wrap justify-content-between align-items-start mt-5">
                    <div className="col-12 col-md-4 mb-3">
                        <h3 className="fw-bold">Bed Inventory</h3>
                        <p>Home / Inventory & Procument / Bed Inventory</p>
                    </div>

                    <div className="col-12 col-md-6 d-flex flex-wrap justify-content-md-end align-items-center gap-3">
                        {/* Add Bed Button */}
                        <button
                            className="btn btn-primary d-flex align-items-center gap-2 px-4 py-3 shadow-sm"
                            onClick={() => navigate("/addbedinventory")}
                            style={{ borderRadius: "8px" }}
                        >
                            <i className="fa-solid fa-bed"></i> {/* Font Awesome icon */}
                            Add Bed
                        </button>

                        {/* Search Input */}
                        <div className="position-relative" style={{ maxWidth: "305px", width: "100%" }}>
                            <i
                                className="fa fa-search position-absolute text-muted"
                                style={{
                                    top: "50%",
                                    left: "12px",
                                    transform: "translateY(-50%)",
                                    pointerEvents: "none",
                                }}
                            ></i>
                            <input
                                type="text"
                                placeholder="Search by Ward..."
                                value={searchTerm}
                                onChange={handleSearch}
                                className="form-control ps-5 shadow-sm"
                                style={{
                                    height: "56px",
                                    borderRadius: "8px",
                                    border: "1px solid #ced4da",
                                }}
                            />
                        </div>
                    </div>

                </div>

                {/* Table */}
                <div className="table-responsive mt-5">
                    <table className="table table-bordered text-center align-middle table-striped">
                        <thead className="table-light">
                            <tr>
                                <th>ID</th>
                                <th>Ward No</th>
                                <th>Room ID</th>
                                <th>Bed Number</th>
                                <th>Status</th>
                                <th>Hospital ID</th>
                                <th>Created At</th>
                                <th>Update Status</th>
                                <th>Assign Bed</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {beds.length > 0 ? (
                                beds.map((item) => (
                                    <tr key={item.id}>
                                        <td>{item.id}</td>
                                        <td>{item.wardNo}</td>
                                        <td>{item.roomId}</td>
                                        <td>{item.bedNumber}</td>
                                        <td>{item.status}</td>
                                        <td>{item.hospitalId}</td>
                                        <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                                        <td>
                                            <button className="btn btn-primary" onClick={() => handleOpenModal(item)}>
                                                Update Status
                                            </button>
                                        </td>
                                        <td>
                                            <button className="btn btn-primary" onClick={() => handleOpenAssignModal(item)}>
                                                Assign Bed
                                            </button>
                                        </td>



                                        <td>
                                            <div className="d-flex justify-content-center gap-2">
                                                <button
                                                    className="btn p-1"
                                                    title="Edit"
                                                    onClick={() => navigate(`/editbed/${item.id}`)}
                                                >
                                                    <i className="fa-regular fa-pen-to-square text-success" />
                                                </button>
                                                <button
                                                    className="btn p-1"
                                                    title="Delete"
                                                    onClick={() => handleDeleteClick(item.id)}
                                                >
                                                    <i className="fa-regular fa-trash-can text-danger" />
                                                </button>
                                            </div>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8">No beds found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <nav aria-label="Page navigation" className="mt-4">
                    <ul className="pagination justify-content-center flex-wrap">
                        <li className={`page-item mb-4 ${pagination.currentPage === 1 ? "disabled" : ""}`}>
                            <button
                                className="page-link text-secondary"
                                onClick={() => handlePageChange(pagination.currentPage - 1)}
                            >
                                Prev
                            </button>
                        </li>

                        {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((num) => (
                            <li key={num} className="page-item mx-1">
                                <button
                                    className={`page-link rounded text-dark fw-semibold ${pagination.currentPage === num ? "text-white" : ""
                                        }`}
                                    style={{
                                        backgroundColor:
                                            pagination.currentPage === num ? "#0096d4" : "#e0e0e0",
                                    }}
                                    onClick={() => handlePageChange(num)}
                                >
                                    {num}
                                </button>
                            </li>
                        ))}

                        <li
                            className={`page-item mb-4 ${pagination.currentPage === pagination.totalPages ? "disabled" : ""
                                }`}
                        >
                            <button
                                className="page-link text-secondary"
                                onClick={() => handlePageChange(pagination.currentPage + 1)}
                            >
                                Next
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
            <Modal open={openModal} onClose={handleCloseModal}>
                <Box
                    sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        bgcolor: "background.paper",
                        borderRadius: 2,
                        boxShadow: 24,
                        p: 4,
                        minWidth: 300,
                    }}
                >
                    <Typography variant="h6" gutterBottom>
                        Update Bed Status
                    </Typography>

                    <FormControl fullWidth sx={{ mt: 2 }}>
                        <InputLabel>Status</InputLabel>
                        <Select value={statusUpdate} onChange={handleStatusChange} label="Status">
                            <MenuItem value="Available">Available</MenuItem>
                            <MenuItem value="Occupied">Occupied</MenuItem>
                            <MenuItem value="Maintenance">Maintenance</MenuItem>
                            <MenuItem value="Cleaning">Cleaning</MenuItem>
                            <MenuItem value="Reserved">Reserved</MenuItem>

                        </Select>
                    </FormControl>

                    <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
                        <Button variant="contained" color="secondary" onClick={handleCloseModal}>
                            Cancel
                        </Button>
                        <Button variant="contained" color="primary" onClick={handleUpdateStatus}>
                            Update
                        </Button>
                    </Box>
                </Box>
            </Modal>
            <Modal open={openAssignModal} onClose={handleCloseAssignModal}>
                <Box
                    sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        bgcolor: "background.paper",
                        borderRadius: 2,
                        boxShadow: 24,
                        p: 4,
                        minWidth: 400,
                    }}
                >
                    <Typography variant="h6" gutterBottom>
                        Assign Bed to Patient
                    </Typography>

                    <FormControl fullWidth sx={{ mt: 2 }}>

                        <InputLabel>Room Type</InputLabel>
                        <Select label="Type" name="type"
                            value={assignForm.type}
                            onChange={handleAssignChange}
                        >
                            <MenuItem value="General">General</MenuItem>
                            <MenuItem value="Semi-Private">Semi-Private</MenuItem>
                            <MenuItem value="Private">Private</MenuItem>
                            <MenuItem value="ICU">ICU</MenuItem>


                        </Select>
                    </FormControl>

                    <FormControl fullWidth sx={{ mt: 2 }}>
                        <label>Patient</label>
                        <input
                            type="text"
                            name="patientId"
                            className="form-control"
                            value={assignForm.patientId}
                            onChange={handleAssignChange}
                        />
                    </FormControl>
                    {/* <FormControl fullWidth sx={{ mt: 2 }}>
                        <label>Room Number</label>
                        <input
                            type="text"
                            name="roomNumber"
                            className="form-control"
                            value={assignForm.roomNumber}
                            onChange={handleAssignChange}
                        />
                    </FormControl> */}

                    <FormControl fullWidth sx={{ mt: 2 }}>
                        <label>Assigned Date</label>
                        <input
                            type="date"
                            name="assignedDate"
                            className="form-control"
                            value={assignForm.assignedDate}
                            onChange={handleAssignChange}
                        />
                    </FormControl>

                    <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
                        <Button variant="outlined" onClick={handleCloseAssignModal}>
                            Cancel
                        </Button>
                        <Button variant="contained" color="primary" onClick={handleAssignSubmit}>
                            Assign
                        </Button>
                    </Box>
                </Box>
            </Modal>


        </div>
    );
};

export default BedInventory;
