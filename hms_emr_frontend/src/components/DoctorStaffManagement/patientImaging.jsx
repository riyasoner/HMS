import React, { useEffect, useState } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { Spinner, Alert } from "react-bootstrap";
import { FaDownload, FaEye, FaFileAlt, FaHospital } from "react-icons/fa";

const ImagingDetails = ({ patientId }) => {
    const { get } = useApi();
    const [imagingData, setImagingData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchImagingData = async () => {
            try {
                const response = await get(`${endpoints.getAllImagingByPatient}?patientId=${patientId}`);

                if (response.status) {
                    setImagingData(response.data);
                } else {
                    setError(response.message || "No imaging records found.");
                }
            } catch (error) {
                console.error("Error fetching imaging data:", error);
                setError("Server error while fetching imaging data.");
            } finally {
                setLoading(false);
            }
        };

        if (patientId) {
            fetchImagingData();
        }
    }, [patientId]);

    if (loading) return <div className="text-center my-5"><Spinner animation="border" /></div>;
    if (error) return <Alert variant="danger" className="text-center">{error}</Alert>;

    return (
        <div style={{ overflowX: "auto", whiteSpace: "nowrap", paddingBottom: "1rem" }}>
            <div style={{ display: "inline-flex", gap: "1rem", minWidth: "100%" }}>
                {imagingData.map((imaging) => (
                    <div
                        key={imaging.id}
                        style={{
                            flex: "0 0 300px",
                            maxWidth: "300px",
                            background: "#fff",
                            borderRadius: "10px",
                            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                            padding: "1rem",
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        <div style={{ fontWeight: "bold", fontSize: "1.2rem", marginBottom: "0.25rem" }}>
                            <FaFileAlt className="me-2" />
                            {imaging.imagingType || "—"}
                        </div>
                        <div style={{ color: "#6c757d", marginBottom: "0.75rem" }}>
                            {imaging.bodyPart || "—"}
                        </div>

                        <div style={{ fontSize: "0.9rem" }}>
                            <p>
                                <FaHospital className="me-2" />
                                <strong>Hospital:</strong> {imaging.hospital || "—"}
                            </p>
                            <p>
                                <i className="fa-solid fa-location-dot me-2" />
                                <strong>Location:</strong> {imaging.location || "—"}
                            </p>
                            <p>
                                <i className="fa-regular fa-calendar-days me-2" />
                                <strong>Date:</strong>{" "}
                                {imaging.imagingDate
                                    ? new Date(imaging.imagingDate).toLocaleDateString()
                                    : "—"}
                            </p>
                            <div className="mb-2">
                                <span className="badge bg-info me-2">Findings:</span>
                                <span style={{ whiteSpace: "normal", wordBreak: "break-word" }}>
                                    {imaging.findings || "—"}
                                </span>
                            </div>
                            <div className="mb-2">
                                <span className="badge bg-warning me-2">Diagnosis:</span>
                                <span style={{ whiteSpace: "normal", wordBreak: "break-word" }}>
                                    {imaging.diagnosis || "—"}
                                </span>
                            </div>
                        </div>

                        <div className="mt-auto d-flex justify-content-between pt-3">
                            {imaging.imagingFile ? (
                                <a
                                    href={imaging.imagingFile}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-outline-primary btn-sm"
                                >
                                    <FaEye className="me-1" /> View
                                </a>
                            ) : (
                                <button className="btn btn-outline-secondary btn-sm" disabled>
                                    <FaEye className="me-1" /> No File
                                </button>
                            )}

                            {imaging.reportFile ? (
                                <a
                                    href={imaging.reportFile}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    download={`Report_${imaging.patientId}_${imaging.id}.pdf`}
                                    className="btn btn-outline-success btn-sm"
                                >
                                    <FaDownload className="me-1" /> Report
                                </a>
                            ) : (
                                <button className="btn btn-outline-secondary btn-sm" disabled>
                                    <FaDownload className="me-1" /> No Report
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImagingDetails;
