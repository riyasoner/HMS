import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";
import dayjs from "dayjs";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { toast, ToastContainer } from "react-toastify";
import useUserType from "../../service/getUserType";
import NotesList from "./Notes";
import PastVisits from "./PastvisitDate";
import PrescriptionSection from "./PrescrptionOrder";

const History = ({ patientId }) => {


    const navigate = useNavigate();
    const { get, patch } = useApi();
    const userType = useUserType();
    const [pastVisitDates, setPastVisitDates] = useState([]);
    const [pastVisitDateData, setPastVisitDateData] = useState([]);
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);
    const [isExpanded, setIsExpanded] = useState(false);
    const [notFound, setNotFound] = useState("")
    const [showNote, setShowNote] = useState(false);

    const getFormattedDate = (date) => dayjs(date).format("MM-DD-YYYY");

    const toggleExpand = () => setIsExpanded((prev) => !prev);

    const getPastVisitDates = async () => {
        try {
            const response = await get(`${endpoints.getDoctorPastVisitDate}?patientId=${patientId}`);
            const pastDates = response.data || [];
            setPastVisitDates(pastDates);

            if (pastDates.length > 0) {
                const firstDate = getFormattedDate(pastDates[0]?.appointmentDate);
                setSelectedDate(firstDate);
                getPastVisitDateData(firstDate);
            }
        } catch (err) {
            console.error("Error fetching past visit dates:", err);
        }
    };

    const getPastVisitDateData = async (visitDate) => {
        try {
            if (!visitDate) return;

            setSelectedDate(visitDate);
            const visitData = await get(
                `${endpoints.doctorPastVisitDateByData}?patientId=${patientId}&date=${visitDate}`
            );

            setPastVisitDateData(visitData.data || []);
        } catch (err) {
            console.error("Error fetching past visit data:", err);
            setPastVisitDateData([]);
        }
    };

    // ✅ Fetch today's visit data
    const getTodayVisitDateData = async () => {
        try {
            const visitDate = dayjs().format("YYYY-MM-DD");

            const visitData = await get(
                `${endpoints.doctorPastVisitDateByData}?patientId=${patientId}&date=${visitDate}`
            );

            setSelectedPatient(visitData?.data);
            if (visitData?.data) {
                toggleExpand();
            }
        } catch (err) {
            console.error("No visits found:", err);
            if (userType === 'admin') {
                navigate(`/doctor/add-patient-visit/${patientId}`);

            }
            setNotFound("Today's visit not found.")
        }
    };

    // ✅ Handle click on past visit dates
    const handleDataClick = async (item) => {
        const formattedDate = getFormattedDate(item?.appointmentDate);
        await getPastVisitDateData(formattedDate);
    };
    const getFormatedDate = (date) => {
        return new Date(date).toLocaleDateString("en-US", {
            month: "2-digit",
            day: "2-digit",
            year: "2-digit",
        });
    };


    // ✅ Fetch visit dates on component mount
    useEffect(() => {
        if (patientId) {
            getPastVisitDates();
        }
        getTodayVisitDateData();

    }, [patientId]);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editedData, setEditedData] = useState({});
    const toggleEditMode = () => {
        setIsEditMode((prev) => !prev);

        if (!isEditMode && pastVisitDateData.length > 0) {
            // Clone current selected past visit data
            setEditedData({ ...pastVisitDateData[0] });
        }
    };
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditedData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // ✅ Save edited data
    const handleSave = async () => {
        setIsEditMode(false);
        try {
            const response = await patch(`${endpoints.updateVisit}?id=${editedData.id}`, editedData);   // ✅ Pass visitId as query parameter
            if (response.status) {
                // getTodayVisitDateData()
                await getPastVisitDateData(selectedDate);
                toast.success("visit updated successfully !")
            } else {
                toast.error("somethings went wrong!")
            }
        } catch (err) {
            toast.error(err.message || "somethings went wrong!")

        }

    };
    const handleClose = () => {
        setSelectedPatient(null);
        setIsEditMode(false);
    };


    return (
        <div className="container">
            <ToastContainer />
            <div className="row g-4 m-1" style={{ minHeight: "5vh" }}>
                <div
                    className="bg-light p-3 rounded shadow-sm fw-semibold text-dark d-inline-block"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setShowNote(true)}
                >
                    <i className="fas fa-sticky-note me-2" style={{ color: 'green' }}></i>
                    View Note
                </div>
                {/* Left Section: Past Visits */}
                <div className="col-md-6 bg-light p-2 card border" style={{ maxHeight: "90vh", overflowY: "auto" }}>
                    {/* Past Visit Dates */}
                    <PastVisits pastVisitDates={pastVisitDates} handleDataClick={handleDataClick} />

                    {/* Past Visit Data */}
                    <div className="bg-white mt-2 p-2 position-relative" style={{ maxHeight: "50vh", overflowY: "auto" }}>
                        {pastVisitDateData.length === 0 ? (
                            <div className="p-4 text-center">
                                <h5 className="fw-bold">No Visit Found</h5>
                                <h5 className="mt-1 fw-bold">Please Add Visit First</h5>
                            </div>
                        ) : isEditMode ? (
                            <>
                                {/* Dropdown for Status */}
                                <div className="mb-2">
                                    <label className="fw-bold">Status:</label>
                                    <select
                                        className="form-control"
                                        name="status"
                                        value={editedData.status || ''}
                                        onChange={handleInputChange}
                                    >
                                        <option value="">Select status</option>
                                        <option value="ongoing">Ongoing</option>
                                        <option value="completed">Completed</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                </div>

                                {/* Remaining Input Fields */}
                                {[
                                    { label: "Symptoms", name: "symptoms" },
                                    { label: "Diagnosis", name: "diagnosis" },
                                    { label: "Treatment Plan", name: "treatmentPlan" },
                                    { label: "Visit Type", name: "visitType" },
                                ].map(({ label, name }) => (
                                    <div className="mb-2" key={name}>
                                        <label className="fw-bold">{label}:</label>
                                        <input
                                            className="form-control"
                                            name={name}
                                            value={editedData[name] || ''}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                ))}


                                {/* Buttons */}
                                <div className="d-flex gap-2 mt-3">
                                    <button className="btn btn-success" onClick={handleSave}>Save</button>
                                    <button className="btn btn-secondary" onClick={toggleEditMode}>Cancel</button>
                                </div>
                            </>
                        ) : (
                            <>
                                {/* Edit Button */}
                                <button
                                    className="btn btn-sm btn-outline-primary position-absolute"
                                    style={{ top: '10px', right: '10px' }}
                                    onClick={toggleEditMode}
                                    title="Edit"
                                >
                                    <i className="fas fa-edit"></i>
                                </button>

                                {/* Readonly View */}
                                <p><strong>Status:</strong> {pastVisitDateData[0]?.status}</p>
                                <p><strong>Symptoms:</strong> {pastVisitDateData[0]?.symptoms}</p>
                                <p><strong>Diagnosis:</strong> {pastVisitDateData[0]?.diagnosis}</p>
                                <p><strong>Medication:</strong> {pastVisitDateData[0]?.prescription?.medication}</p>
                                <p><strong>Notes:</strong> {pastVisitDateData[0]?.prescription?.notes}</p>
                                <p><strong>Treatment Plan:</strong> {pastVisitDateData[0]?.treatmentPlan}</p>
                                <p><strong>Visit Type:</strong> {pastVisitDateData[0]?.visitType}</p>

                                <div className="mt-2">
                                    <strong>Tests Ordered:</strong>
                                    {pastVisitDateData[0]?.testsOrdered?.length > 0 ? (
                                        <ul className="mt-2">
                                            {pastVisitDateData[0].testsOrdered.map((test, index) => (
                                                <li key={index}>
                                                    <strong>{test.testName}</strong> - {test.testType} ({test.status})
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-muted">No tests ordered.</p>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </div>

                <div className="col-md-6" style={{ maxHeight: "90vh", overflowY: "auto" }}>
                    {showNote ? (
                        <div className="card bg-light h-100 p-4 border">
                            <div className="mt-auto text-end">
                                <button className="btn btn-secondary btn-sm" onClick={() => setShowNote(false)}>
                                    Back to Visit
                                </button>
                            </div>
                            {/* ⬇Render the NotesList component and pass patientId */}
                            <NotesList patientId={patientId} />
                        </div>
                    ) : (
                        <>
                            {/* Right Section: Today's Visit */}
                            {/* <div className="col-md-6" style={{ maxHeight: "90vh", overflowY: "auto" }}> */}
                            {!selectedPatient ? (
                                <div className="card bg-light h-100 d-flex justify-content-center align-items-center p-4 border">
                                    {userType === "admin" ? (
                                        <>
                                            <button
                                                onClick={getTodayVisitDateData}
                                                className="btn btn-dark w-md-50 mb-3 border"
                                                aria-label="Open today's visit details"
                                            >
                                                Open Today's Visit Detail View
                                            </button>
                                            {selectedPatient === null && (
                                                <p className="text-danger mt-2">{notFound}</p>
                                            )}
                                        </>
                                    ) : (
                                        <p className="text-danger mt-2">{notFound || "Loading visit data..."}</p>
                                    )}
                                </div>
                            ) : (
                                <div className="bg-light rounded p-3 d-flex flex-column card h-100 border">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <h3 className="fw-bold text-decoration-underline">Today's Visit Detail View</h3>
                                        <div className="d-flex gap-2">
                                            {isEditMode ? (
                                                <>
                                                    <button onClick={handleSave} className="btn btn-success btn-sm">Save</button>
                                                    <button onClick={toggleEditMode} className="btn btn-secondary btn-sm">Cancel</button>
                                                </>
                                            ) : (
                                                <button onClick={toggleEditMode} className="btn btn-primary btn-sm">                                    <i className="fas fa-edit"></i>
                                                </button>
                                            )}
                                            {userType === 'admin' && (
                                                <button
                                                    onClick={handleClose}
                                                    className="p-1 rounded hover-bg-gray border"
                                                    aria-label="Close details"
                                                >
                                                    <RxCross2 />
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    <div className="bg-white mt-2 p-2" style={{ maxHeight: "70vh", overflowY: "auto" }}>
                                        {selectedPatient && (
                                            <>
                                                {isEditMode ? (
                                                    <>
                                                        {/* ✅ Editable Fields */}
                                                        <div className="mb-3">
                                                            <label className="fw-bold">Visit Date:</label>
                                                            <input
                                                                type="date"
                                                                name="visitDate"
                                                                value={dayjs(editedData.visitDate).format("YYYY-MM-DD") || ""}
                                                                onChange={handleInputChange}
                                                                className="form-control"
                                                            />
                                                        </div>
                                                        <div className="mb-3">
                                                            <label className="fw-bold">Visit Type:</label>
                                                            <input
                                                                type="text"
                                                                name="visitType"
                                                                value={editedData.visitType || ""}
                                                                onChange={handleInputChange}
                                                                className="form-control"
                                                            />
                                                        </div>

                                                        {/* ✅ Dropdown for Status */}
                                                        <div className="mb-3">
                                                            <label className="fw-bold">Status:</label>
                                                            <select
                                                                name="status"
                                                                value={editedData.status || ""}
                                                                onChange={handleInputChange}
                                                                className="form-control"
                                                            >
                                                                <option value="ongoing">Ongoing</option>
                                                                <option value="completed">Completed</option>
                                                                <option value="cancelled">Cancelled</option>
                                                            </select>
                                                        </div>

                                                        <div className="mb-3">
                                                            <label className="fw-bold">Symptoms:</label>
                                                            <input
                                                                type="text"
                                                                name="symptoms"
                                                                value={editedData.symptoms || ""}
                                                                onChange={handleInputChange}
                                                                className="form-control"
                                                            />
                                                        </div>

                                                        <div className="mb-3">
                                                            <label className="fw-bold">Diagnosis:</label>
                                                            <input
                                                                type="text"
                                                                name="diagnosis"
                                                                value={editedData.diagnosis || ""}
                                                                onChange={handleInputChange}
                                                                className="form-control"
                                                            />
                                                        </div>

                                                        <div className="mb-3">
                                                            <label className="fw-bold">Treatment Plan:</label>
                                                            <input
                                                                type="text"
                                                                name="treatmentPlan"
                                                                value={editedData.treatmentPlan || ""}
                                                                onChange={handleInputChange}
                                                                className="form-control"
                                                            />
                                                        </div>

                                                        {/* ✅ Editable Tests */}
                                                        <div className="mb-3">
                                                            <label className="fw-bold">Tests Ordered:</label>
                                                            {editedData.testsOrdered?.map((test, index) => (
                                                                <div key={index} className="border p-2 rounded mb-2">
                                                                    <input
                                                                        type="text"
                                                                        placeholder="Test Name"
                                                                        value={test.testName}
                                                                        onChange={(e) => {
                                                                            const updatedTests = [...editedData.testsOrdered];
                                                                            updatedTests[index].testName = e.target.value;
                                                                            setEditedData({ ...editedData, testsOrdered: updatedTests });
                                                                        }}
                                                                        className="form-control mb-2"
                                                                    />
                                                                    <input
                                                                        type="text"
                                                                        placeholder="Test Type"
                                                                        value={test.testType}
                                                                        onChange={(e) => {
                                                                            const updatedTests = [...editedData.testsOrdered];
                                                                            updatedTests[index].testType = e.target.value;
                                                                            setEditedData({ ...editedData, testsOrdered: updatedTests });
                                                                        }}
                                                                        className="form-control mb-2"
                                                                    />
                                                                    <select
                                                                        value={test.status}
                                                                        onChange={(e) => {
                                                                            const updatedTests = [...editedData.testsOrdered];
                                                                            updatedTests[index].status = e.target.value;
                                                                            setEditedData({ ...editedData, testsOrdered: updatedTests });
                                                                        }}
                                                                        className="form-control"
                                                                    >
                                                                        <option value="pending">Pending</option>
                                                                        <option value="completed">Completed</option>
                                                                        <option value="cancelled">Cancelled</option>
                                                                    </select>
                                                                </div>
                                                            ))}
                                                        </div>

                                                        {/* ✅ Editable Vital Signs */}
                                                        <div className="mb-3">
                                                            <label className="fw-bold">Vital Signs:</label>
                                                            {Object.entries(editedData.vitalSigns || {}).map(([key, value], index) => (
                                                                <div key={index} className="mb-2">
                                                                    <label className="form-label">{key.replace(/([A-Z])/g, " $1")}</label>
                                                                    <input
                                                                        type="text"
                                                                        value={value}
                                                                        onChange={(e) => {
                                                                            const updatedVitalSigns = {
                                                                                ...editedData.vitalSigns,
                                                                                [key]: e.target.value
                                                                            };
                                                                            setEditedData({ ...editedData, vitalSigns: updatedVitalSigns });
                                                                        }}
                                                                        className="form-control"
                                                                    />
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </>
                                                ) : (
                                                    <>
                                                        {selectedPatient.length > 0 ? (
                                                            <>
                                                                {/* ✅ Read-Only Display */}
                                                                <p>
                                                                    <span className="fw-bold">Visit Date:</span>
                                                                    {selectedPatient[0]?.visitDate ? dayjs(selectedPatient[0].visitDate).format("MM/DD/YYYY") : "N/A"}
                                                                </p>
                                                                <p><span className="fw-bold">Visit Type:</span> {selectedPatient[0]?.visitType || "N/A"}</p>
                                                                <p><span className="fw-bold">Status:</span> {selectedPatient[0]?.status || "N/A"}</p>
                                                                <p><span className="fw-bold">Symptoms:</span> {selectedPatient[0]?.symptoms || "N/A"}</p>
                                                                <p><span className="fw-bold">Diagnosis:</span> {selectedPatient[0]?.diagnosis || "N/A"}</p>
                                                                <p><span className="fw-bold">Treatment Plan:</span> {selectedPatient[0]?.treatmentPlan || "N/A"}</p>

                                                                {/* ✅ Display Tests */}
                                                                <div className="mt-2">
                                                                    <span className="fw-bold">Tests Ordered:</span>
                                                                    {selectedPatient[0]?.testsOrdered?.length > 0 ? (
                                                                        <ul className="mt-2">
                                                                            {selectedPatient[0].testsOrdered.map((test, index) => (
                                                                                <li key={index}>
                                                                                    <strong>{test.testName}</strong> - {test.testType} ({test.status})
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    ) : (
                                                                        <p className="text-muted">No tests ordered.</p>
                                                                    )}
                                                                </div>

                                                                {/* ✅ Display Vital Signs */}
                                                                <div className="mt-2">
                                                                    <span className="fw-bold">Vital Signs:</span>
                                                                    {selectedPatient[0]?.vitalSigns && Object.keys(selectedPatient[0]?.vitalSigns).length > 0 ? (
                                                                        <ul className="mt-2">
                                                                            {Object.entries(selectedPatient[0]?.vitalSigns).map(([key, value]) => (
                                                                                <li key={key}>
                                                                                    <strong>{key.replace(/([A-Z])/g, " $1")}:</strong> {value}
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    ) : (
                                                                        <p className="text-muted">No vital signs recorded.</p>
                                                                    )}
                                                                </div>
                                                            </>
                                                        ) : (
                                                            // ✅ No visit found message
                                                            <p className="text-danger">No visit found.</p>
                                                        )}
                                                    </>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* </div> */}
                        </>
                    )}
                </div>

                <div>
                    <PrescriptionSection patientId={patientId} />
                </div>

            </div>
        </div>
    );
};

export default History;
