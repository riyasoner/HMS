import React, { useEffect, useState } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import dayjs from "dayjs";
import { FaUserMd, FaPills, FaCalendarAlt, FaNotesMedical, FaFileMedical, FaHeartbeat } from "react-icons/fa";

const PatientOverview = ({ patientId }) => {  // ✅ Receive patientId as a prop
    const { get } = useApi();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [overview, setOverview] = useState(null);

    useEffect(() => {
        const fetchOverview = async () => {
            if (!patientId) {
                setError("Patient ID is required.");
                setLoading(false);
                return;
            }

            try {
                const response = await get(`${endpoints.getPatientOverview}?patientId=${patientId}`);  // ✅ Pass patientId in the query
                if (response.status) {
                    setOverview(response.data);
                } else {
                    setError(response.message || "Failed to load overview.");
                }
            } catch (err) {
                console.error("Error fetching patient overview:", err);
                setError("An error occurred while fetching overview.");
            } finally {
                setLoading(false);
            }
        };

        fetchOverview();
    }, [patientId]);

    if (loading) return <div className="text-center mt-5"><div className="spinner-border text-warning" role="status" /></div>;
    if (error) return <div className="alert alert-danger">{error}</div>;
    if (!overview) return <div className="alert alert-warning">No overview data available.</div>;

    const { patientDetails, metrics } = overview;

    // ✅ Helper function to format dates in MM/DD/YYYY
    const formatDate = (date) => dayjs(date).format("MM/DD/YYYY");

    return (
        <div className="container my-5">
            
            {/* ✅ Heading */}
            <h2 className="fw-bold text-warning text-start mb-4">Overview</h2>

            {/* ✅ Patient Information */}
            <div className="card border-0 shadow-lg mb-5">
                <div className="card-header bg-black text-warning">  
                    <h3 className="mb-0"><FaUserMd className="me-2" /> Patient Information</h3>
                </div>
                <div className="card-body row g-4 p-4">
                    <div className="col-md-6">
                        <h5 className="fw-bold">{patientDetails.fullName}</h5>
                        <p className="text-muted">Contact: {patientDetails.contact}</p>
                        <p className="text-muted">Gender: {patientDetails.gender}</p>
                    </div>
                    <div className="col-md-6">
                        <p className="text-muted">DOB: {formatDate(patientDetails.dob)}</p>
                        <p className="text-muted">Disease: {patientDetails.disease}</p>
                    </div>
                </div>
            </div>

            {/* ✅ Metrics Section */}
            <div className="row g-4 mb-5">
                {[  
                    { icon: <FaCalendarAlt />, title: "Appointments", value: metrics.totalAppointments, color: "#FFC107" },
                    { icon: <FaPills />, title: "Medications", value: metrics.totalMedications, color: "#28a745" },
                    { icon: <FaHeartbeat />, title: "Visits", value: metrics.totalVisits, color: "#17a2b8" }
                ].map((item, index) => (
                    <div key={index} className="col-md-4">
                        <div className="card text-center border-0 shadow-lg h-100" style={{ backgroundColor: item.color, color: "#212529" }}>
                            <div className="card-body">
                                <div className="display-4 mb-2">{item.icon}</div>
                                <h4 className="fw-bold">{item.title}</h4>
                                <h2 className="fw-bold">{item.value}</h2>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* ✅ Merged Appointments & Prescriptions into a Single Card */}
            <div className="card border-0 shadow-lg mb-5">
                <div className="card-header bg-black text-warning">
                    <h4><FaFileMedical className="me-2" /> Appointments & Prescriptions</h4>
                </div>
                <div className="card-body p-4">
                    
                    {/* ✅ Upcoming Appointments */}
                    <div className="mb-4">
                        <h5 className="fw-bold text-dark mb-3"><FaCalendarAlt className="me-2" />Upcoming Appointments</h5>
                        {metrics.upcomingAppointments.length > 0 ? (
                            <div className="list-group">
                                {metrics.upcomingAppointments.map((appt, index) => (
                                    <div key={index} className="list-group-item">
                                        <h6 className="mb-1">{appt.doctorName}</h6>
                                        <p className="text-muted">{appt.specialization}</p>
                                        <p className="text-muted">{formatDate(appt.date)}</p>
                                        <p className="text-muted">{appt.reason}</p>

                                        <span className={`badge bg-${appt.status === "Confirmed" ? "success" : "warning"}`}>
                                            {appt.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : <p className="text-muted">No upcoming appointments.</p>}
                    </div>

                    <hr className="my-4" />

                    {/* ✅ Recent Prescriptions */}
                    <div>
                        <h5 className="fw-bold text-dark mb-3"><FaNotesMedical className="me-2" />Recent Prescriptions</h5>
                        {metrics.recentPrescriptions.length > 0 ? (
                            <div className="list-group">
                                {metrics.recentPrescriptions.map((pres, index) => (
                                    <div key={index} className="list-group-item">
                                        <h6 className="mb-1">{pres.doctorName}</h6>
                                        <p className="text-muted">{pres.specialization}</p>
                                        <p className="text-muted">{formatDate(pres.date)}</p>
                                        <p className="text-muted"><strong>Medications:</strong> {pres.medications}</p>
                                    </div>
                                ))}
                            </div>
                        ) : <p className="text-muted">No recent prescriptions.</p>}
                    </div>
                </div>
            </div>

            {/* ✅ Imaging Records */}
            <div className="row g-4 mt-5">
                <div className="col-md-12">
                    <div className="card border-0 shadow-lg">
                        <div className="card-header bg-black text-warning">
                            <h4><FaFileMedical className="me-2" /> Imaging Records</h4>
                        </div>
                        <div className="card-body p-4">
                            {metrics.imagingRecords.length > 0 ? (
                                <div className="list-group">
                                    {metrics.imagingRecords.map((img, index) => (
                                        <div key={index} className="list-group-item">
                                            <h6 className="mb-1">{img.type}</h6>
                                            <p className="text-muted">{formatDate(img.date)}</p>
                                            {img.reportFile && (
                                                <a href={img.reportFile} target="_blank" rel="noopener noreferrer" className="btn btn-warning btn-sm">
                                                    View Report
                                                </a>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : <p className="text-muted">No imaging records found.</p>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientOverview;
