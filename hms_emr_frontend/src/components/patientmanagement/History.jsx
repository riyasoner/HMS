import React, { useEffect, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import dayjs from "dayjs";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";

const History = () => {
    const { get } = useApi();

    const [pastVisitDates, setPastVisitDates] = useState([]);
    const [visitData, setVisitData] = useState([]);
    const [selectedDate, setSelectedDate] = useState(null);

    const [isExpanded, setIsExpanded] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState([]);
    const [todayVisitNotFound, setTodayVisitNotFound] = useState(false);

    // ✅ Format date functions
    const getFormattedDate = (date) => dayjs(date).format("YYYY-MM-DD");
    const getDisplayDate = (date) =>
        new Date(date).toLocaleDateString("en-US", {
            month: "2-digit",
            day: "2-digit",
            year: "2-digit",
        });

    // ✅ Fetch all past visit dates
    const getPastVisitDates = async () => {
        try {
            const response = await get(`${endpoints.getDoctorPastVisitDate}`);
            const pastDates = response.data || [];

            setPastVisitDates(pastDates);

            if (pastDates.length > 0) {
                const firstDate = getFormattedDate(pastDates[0]?.appointmentDate);
                setSelectedDate(firstDate);
                getVisitDataByDate(firstDate);
            }
        } catch (err) {
            console.error("Error fetching past visit dates:", err);
        }
    };

    // ✅ Fetch visit data by date
    const getVisitDataByDate = async (visitDate) => {
        try {
            if (!visitDate) return;

            setSelectedDate(visitDate);

            const response = await get(
                `${endpoints.doctorPastVisitDateByData}?date=${visitDate}`
            );

            const visitDetails = response.data || [];

            setVisitData(visitDetails);
        } catch (err) {
            console.error("Error fetching visit data:", err);
            setVisitData([]);
        }
    };

    // ✅ Fetch today's visit
    const getTodayVisitDateData = async () => {
        try {
            const todayDate = dayjs().format("YYYY-MM-DD");

            const response = await get(
                `${endpoints.doctorPastVisitDateByData}?date=${todayDate}`
            );

            if (response?.data?.length > 0) {
                setSelectedPatient(response.data);
                setTodayVisitNotFound(false);
            } else {
                setSelectedPatient([]);
                setTodayVisitNotFound(true);
            }

            setIsExpanded(true);
        } catch (err) {
            console.error("Error fetching today's visit:", err);
            setTodayVisitNotFound(true);
            setSelectedPatient([]);
            setIsExpanded(true);
        }
    };

    // ✅ Toggle expanded view
    const toggleExpand = () => setIsExpanded((prev) => !prev);

    // ✅ Handle click on past visit dates
    const handleDateClick = async (item) => {
        const formattedDate = getFormattedDate(item?.appointmentDate);
        await getVisitDataByDate(formattedDate);
    };

    // ✅ Fetch visit dates on component mount
    useEffect(() => {
        getPastVisitDates();
    }, []);

    return (
        <div className="container">
            <div className="row g-4 m-1" style={{ minHeight: "5vh" }}>

                {/* ✅ Left Section: Past and Today Visits */}
                <div
                    className="col-md-6 bg-light p-3 card border"
                    style={{ maxHeight: "90vh", overflowY: "auto" }}
                >
                    <h3 className="fw-bold fs-4">Past Visits</h3>

                    {/* Past Visit Dates */}
                    <div className="d-flex flex-nowrap align-items-center gap-2 overflow-auto mt-3">
                        {pastVisitDates.length > 0 ? (
                            pastVisitDates.map((item, index) => {
                                const formattedDate = getFormattedDate(item.appointmentDate);
                                const isActive = selectedDate === formattedDate;

                                return (
                                    <div
                                        key={index}
                                        className={`border px-3 py-1 rounded-pill border-dark text-nowrap`}
                                        style={{
                                            cursor: "pointer",
                                            backgroundColor: isActive ? "#ffeb3b" : "transparent",
                                            color: isActive ? "#000" : "#333",
                                        }}
                                        onClick={() => handleDateClick(item)}
                                    >
                                        <button
                                            className="text-dark text-decoration-none bg-transparent border-0 rounded-pill"
                                            aria-label={`View details for ${item.date}`}
                                        >
                                            {getDisplayDate(item.appointmentDate)}
                                        </button>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="text-center w-100">
                                <p>No past visits found.</p>
                            </div>
                        )}
                    </div>

                    {/* Visit Data */}
                    <div
                        className="bg-white mt-3 p-3"
                        style={{ maxHeight: "70vh", overflowY: "auto" }}
                    >
                        {visitData.length === 0 ? (
                            <div className="p-4 text-center">
                                <h5 className="fw-bold">No Visit Found</h5>
                            </div>
                        ) : (
                            <div>
                                {visitData.map((visit, index) => (
                                    <div key={index} className="mb-4">
                                        <p><span className="fw-bold">Status:</span> {visit.status || "N/A"}</p>
                                        <p><span className="fw-bold">Symptoms:</span> {visit.symptoms || "N/A"}</p>
                                        <p><span className="fw-bold">Diagnosis:</span> {visit.diagnosis || "N/A"}</p>
                                        <p><span className="fw-bold">Medication:</span> {visit.prescription?.medication || "N/A"}</p>
                                        <p><span className="fw-bold">Notes:</span> {visit.prescription?.notes || "N/A"}</p>
                                        <p><span className="fw-bold">Treatment Plan:</span> {visit.treatmentPlan || "N/A"}</p>
                                        <p><span className="fw-bold">Visit Type:</span> {visit[0]?.visitType}</p>

                                        <div className="mt-2">
                                            <span className="fw-bold">Tests Ordered:</span>
                                            {visit[0]?.testsOrdered?.length > 0 ? (
                                                <ul className="mt-2">
                                                    {visit[0].testsOrdered.map((test, index) => (
                                                        <li key={index}>
                                                            <strong>{test.testName}</strong> - {test.testType} ({test.status})
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : (
                                                <p className="text-muted">No tests ordered.</p>
                                            )}
                                        </div>

                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* ✅ Right Section: Today's Visit */}
                <div className="col-md-6" style={{ maxHeight: "90vh", overflowY: "auto" }}>
                    {!isExpanded ? (
                        <div className="card bg-light h-100 d-flex align-items-end p-4 border">
                            <button
                                onClick={getTodayVisitDateData}
                                className="btn btn-dark w-md-50 mb-3 border"
                                aria-label="Open today's visit details"
                            >
                                Open Today's Visit Detail View
                            </button>
                        </div>
                    ) : (
                        <div className="bg-light rounded p-3 d-flex flex-column card h-100 border">
                            <div className="d-flex justify-content-between align-items-end">
                                <h3 className="fw-bold text-decoration-underline">Today's Visit Detail View</h3>
                                <button
                                    onClick={toggleExpand}
                                    className="p-1 rounded hover-bg-gray border"
                                    aria-label="Close details"
                                >
                                    <RxCross2 />
                                </button>
                            </div>

                            <div className="bg-white mt-2 p-2" style={{ maxHeight: "70vh", overflowY: "auto" }}>
                                {selectedPatient.length > 0 ? (
                                    <>
                                        <p><span className="fw-bold">Status:</span> {selectedPatient[0]?.status}</p>
                                        <p><span className="fw-bold">Symptoms:</span> {selectedPatient[0]?.symptoms}</p>
                                        <p><span className="fw-bold">Diagnosis:</span> {selectedPatient[0]?.diagnosis}</p>
                                    </>
                                ) : (
                                    <p className="text-center text-danger">No Visit Found</p>
                                )}
                            </div>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default History;
