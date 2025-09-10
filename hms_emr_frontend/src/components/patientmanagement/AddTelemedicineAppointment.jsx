import { useState, useEffect } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { useNavigate } from "react-router-dom";

const AddTelemedicineAppointment = () => {
    const [appointmentData, setAppointmentData] = useState({
        doctorId: "",
        appointmentDate: "",
        startTime: "",
        endTime: "",
        consultationType: "Video Call",   // ✅ Fixed to Video Call
        status: "scheduled",
        reasonForVisit: "",
    });

    const navigate = useNavigate();
    const [doctors, setDoctors] = useState([]);
    const { get, post } = useApi();

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const response = await get(endpoints.getAllDoctors);   // ✅ Fetch doctors
                setDoctors(Array.isArray(response.data) ? response.data : []);
            } catch (error) {
                console.error("Error fetching doctors:", error);
                setDoctors([]);
            }
        };
        fetchDoctors();
    }, []);

    const handleChange = (e) => {
        setAppointmentData((prevData) => ({
            ...prevData,
            [e.target.name]: e.target.value,
        }));
    };

    const handleStartTimeChange = (e) => {
        const startTime = e.target.value;
        if (!startTime) return;

        let [hours, minutes] = startTime.split(":").map(Number);

        // Add 30 minutes to end time
        minutes += 30;
        if (minutes >= 60) {
            minutes -= 60;
            hours += 1;
        }

        const endTime = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;

        setAppointmentData((prevData) => ({
            ...prevData,
            startTime: startTime,
            endTime: endTime,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await post(endpoints.addTelemedicineAppointment, appointmentData);
            alert(response.message || "Telemedicine appointment added successfully!");

            // Reset form
            setAppointmentData({
                doctorId: "",
                appointmentDate: "",
                startTime: "",
                endTime: "",
                consultationType: "Video Call",  // ✅ Reset to Video Call
                status: "scheduled",
                reasonForVisit: "",
            });

            setTimeout(() => {
                navigate("/add_telemedicine_appointmnet");
            }, 2000);

        } catch (error) {
            console.error("Error adding appointment:", error);
            alert(error.message || "Failed to add appointment");
        }
    };

    return (
        <div className="container mt-5 p-4 bg-light rounded shadow-lg ms-3">
            <h2 className="mb-4 text-start text-primary">Add Telemedicine Appointment</h2>
            <form onSubmit={handleSubmit} className="p-3 bg-white rounded">

                {/* Doctor Selection */}
                <div className="mb-3">
                    <label className="form-label fw-bold">Select Doctor</label>
                    <select
                        className="form-select"
                        name="doctorId"
                        value={appointmentData.doctorId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Doctor</option>
                        {doctors.map((doctor) => (
                            <option key={doctor.id} value={doctor.id}>
                                {doctor.fullName}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Date and Time Selection */}
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Appointment Date</label>
                        <input
                            type="date"
                            className="form-control"
                            name="appointmentDate"
                            value={appointmentData.appointmentDate}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Start Time</label>
                        <input
                            type="time"
                            className="form-control"
                            name="startTime"
                            value={appointmentData.startTime}
                            onChange={handleStartTimeChange}
                            required
                        />
                    </div>
                </div>

                <div className="mb-3">
                    <label className="form-label fw-bold">End Time</label>
                    <input
                        type="time"
                        className="form-control"
                        name="endTime"
                        value={appointmentData.endTime}
                        readOnly
                        required
                    />
                </div>

                {/* Fixed Consultation Type */}
                <div className="mb-3">
                    <label className="form-label fw-bold">Consultation Type</label>
                    <input
                        type="text"
                        className="form-control"
                        name="consultationType"
                        value="Video Call"           // ✅ Fixed to "Video Call"
                        readOnly
                        disabled
                    />
                </div>

                {/* Status */}
                <div className="mb-3">
                    <label className="form-label fw-bold">Appointment Status</label>
                    <select
                        className="form-select"
                        name="status"
                        value={appointmentData.status}
                        onChange={handleChange}
                        required
                    >
                        <option value="scheduled">Scheduled</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>

                {/* Reason for Visit */}
                <div className="mb-3">
                    <label className="form-label fw-bold">Reason for Visit</label>
                    <textarea
                        className="form-control"
                        name="reasonForVisit"
                        placeholder="Reason for Visit"
                        value={appointmentData.reasonForVisit}
                        onChange={handleChange}
                        rows="3"
                        required
                    />
                </div>

                {/* Submit Button */}
                <button type="submit" className="btn btn-primary w-100">
                    Add Telemedicine Appointment
                </button>
            </form>
        </div>
    );
};

export default AddTelemedicineAppointment;
