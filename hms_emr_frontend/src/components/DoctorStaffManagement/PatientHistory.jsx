import { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate, useParams } from "react-router-dom";
import useApi from "../../hooks/useApi";
import History from "./History";
import ReferralList from "./patientreferral";
import MedicationList from "./PatientMedication";
import LabResults from "./PatientLabResults";
import Imaging from "./patientImaging";
import PatientOverview from "./PatientOverview";
import TR from "../patientmanagement/TR";
import NotesList from "./Notes";
import DraftList from "./Draft";

const DoctorPatientHistory = () => {
    const { patientId } = useParams();
    const navigate = useNavigate();
    const { get } = useApi();
    const [activeTab, setActiveTab] = useState("Overview");

    const navigationTabs = [
        "Overview",
        "History",
        "Medications",
        "Lab Result",
        "Imaging",
        "Referrals",
        "TR",
        "Notes",
        "Draft"
    ];

    useEffect(() => {
        if (patientId) {
            console.log(`Patient ID: ${patientId}`);
        }
    }, [patientId]);

    const handleNavigationPreviousPage = (e) => {
        e.preventDefault();
        navigate(-1);
    };

    const handleTabClick = (tab) => {
        setActiveTab(tab);
    };

    const renderComponent = () => {
        switch (activeTab) {
            case "Overview":
                return <PatientOverview patientId={patientId} />;
            case "History":
                return <History patientId={patientId} />;
            case "Medications":
                return <MedicationList patientId={patientId} />;
            case "Lab Result":
                return <LabResults patientId={patientId} />;
            case "Imaging & Scan":
                return <Imaging patientId={patientId} />;
            case "Referrals":
                return <ReferralList patientId={patientId} />;
            case "TR":
                return <TR patientId={patientId} />;
            case "Notes":
                return <NotesList patientId={patientId} />;
            case "Draft":
                return <DraftList patientId={patientId} />;

            default:
                return <PatientOverview patientId={patientId} />;
        }
    };

    return (
        <div className="container p-md-4">
            <div className="bg-white p-4 rounded-3 card border shadow-lg">

                {/* ✅ Header: Title + Tabs + Back in one row */}
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                    <div>
                        <h2 className="fw-bold fs-4 mb-0">Patient History</h2>
                        <small className="text-muted">Home / Patient History</small>
                    </div>

                    <div className="d-flex flex-wrap align-items-center gap-2 flex-grow-1 justify-content-center">
                        {navigationTabs.map((tab, index) => (
                            <button
                                key={index}
                                className={`btn btn-sm px-3 py-1 ${activeTab === tab ? "btn-dark text-white" : "btn-outline-dark"
                                    }`}
                                onClick={() => handleTabClick(tab)}
                                style={{
                                    fontSize: "0.85rem",
                                    borderRadius: "19px",
                                    whiteSpace: "nowrap",
                                    flexShrink: 0
                                }}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div>
                        <button
                            onClick={handleNavigationPreviousPage}
                            className="btn btn-outline-dark btn-sm"
                            aria-label="Go back"
                        >
                            <IoArrowBack /> Back
                        </button>
                    </div>
                </div>


                {/* ✅ Render Active Component */}
                <div className="mt-1">
                    {renderComponent()}
                </div>
            </div>
        </div>
    );
};

export default DoctorPatientHistory;
