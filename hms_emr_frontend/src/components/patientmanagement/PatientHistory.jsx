import { useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import History from "./History";
import ReferralList from "./Referrals";
import MedicationList from "./Medication";
import LabResults from "./LabResults";
import Imaging from "./Imaging";
import PatientOverview from "./Overview";
// ✅ Placeholder Components
const Overview = () => <div className="p-3">Overview Content Coming Soon...</div>;
const Scan = () => <div className="p-3">Scan Content Coming Soon...</div>;

const PatientHistory = () => {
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

    ];

    const handleNavigationPreviousPage = (e) => {
        e.preventDefault();
        navigate(-1);
    };

    const handleTabClick = (tab) => {
        setActiveTab(tab);
    };

    // ✅ Rendering the Active Tab Component
    const renderComponent = () => {
        switch (activeTab) {
            case "Overview":
                return <PatientOverview />;
            case "History":
                return <History />;
            case "Medications":
                return <MedicationList />;
            case "Lab Result":
                return <LabResults />;
            case "Imaging & Scan":
                return <Imaging />;
            case "Referrals":
                return <ReferralList />;
            default:
                return <Overview />;
        }
    };

    return (
        <div className="container p-md-4">
            <div className="bg-white p-4 rounded-3 card border shadow-lg">

                {/* ✅ Header Section */}
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                    <div className="row w-100 align-items-center">
                        <div className="col-md-3">
                            <h2 className="fw-bold fs-4">Patient History</h2>
                            <small className="text-muted">Home / Patient History</small>
                        </div>

                        {/* ✅ Navigation Tabs */}
                        <div className="col-md-6">
                            <div className="d-flex justify-content-center gap-1 flex-wrap">
                                {navigationTabs.map((tab, index) => (
                                    <button
                                        key={index}
                                        className={`btn btn-sm px-2 py-1 ${activeTab === tab ? "btn-dark text-white" : "btn-outline-dark"}`}
                                        onClick={() => handleTabClick(tab)}
                                        style={{ fontSize: "0.85rem", borderRadius: "19px" }}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* ✅ Back & Add Imaging Buttons */}
                        <div className="col-md-3 d-flex justify-content-end gap-2">
                            <button
                                onClick={handleNavigationPreviousPage}
                                className="btn btn-outline-dark btn-sm"
                                aria-label="Go back"
                            >
                                <IoArrowBack /> Back
                            </button>

                            <button
                                className="btn btn-primary btn-sm"
                                aria-label="Add Imaging"
                                onClick={() => navigate("/addimagingByPatient")}  // ✅ Direct navigation
                            >
                                <i className="fa-solid fa-plus me-1"></i> Add Imaging
                            </button>
                        </div>
                    </div>
                </div>

                {/* ✅ Render Active Component */}
                <div className="mt-4">
                    {renderComponent()}
                </div>
            </div>
        </div>
    );
};

export default PatientHistory;
