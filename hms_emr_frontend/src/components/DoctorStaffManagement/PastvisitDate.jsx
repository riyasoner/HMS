import React, { useState } from 'react';

const PastVisits = ({ pastVisitDates, handleDataClick }) => {
    const [selectedDate, setSelectedDate] = useState(null);

    // Function to format date (you can use a custom date formatting function)
    const getFormattedDate = (date) => {
        // Assuming `date` is a string or Date object, format it accordingly
        const newDate = new Date(date);
        return newDate.toLocaleDateString(); // Customize as needed
    };

    return (
        <div>
            <h3 className="fw-bold fs-4">Past Visits</h3>

            {/* Past Visit Dates */}
            <div className="d-flex flex-nowrap align-items-center gap-2 overflow-auto mt-3">
                {pastVisitDates.map((item, index) => {
                    const formattedDate = getFormattedDate(item.appointmentDate);
                    const isActive = selectedDate === formattedDate;

                    return (
                        <div
                            key={index}
                            className="border px-3 py-1 rounded-pill border-dark text-nowrap"
                            style={{
                                cursor: "pointer",
                                backgroundColor: isActive ? "#ffeb3b" : "transparent",
                                color: isActive ? "#000" : "#333",
                            }}
                            onClick={() => {
                                setSelectedDate(formattedDate); // Set selected date state
                                handleDataClick(item); // Trigger data click handler
                            }}
                        >
                            <button className="text-dark bg-transparent border-0">
                                {formattedDate} {/* Display formatted date */}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default PastVisits;
