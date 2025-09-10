import { useState, useEffect } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { useNavigate } from "react-router-dom";

const AddAppointment = () => {
    const [appointmentData, setAppointmentData] = useState({
        appointmentDate: "",
        appointmentStartTime: "",
        appointmentEndTime: "",
        purposeOfVisit: "",
        notes: "",
        doctorId: "",
        hospitalId: "",
        type: "current",
    });
const navigate = useNavigate();
    const [hospitals, setHospitals] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const { get, post } = useApi();

    useEffect(() => {
        const fetchHospitals = async () => {
            try {
                const response = await get(endpoints.getAllHospitals);
                setHospitals(Array.isArray(response.data) ? response.data : []);
            } catch (error) {
                console.error("Error fetching hospitals:", error);
                setHospitals([]);
            }
        };
        fetchHospitals();
    }, []);

    const handleChange = (e) => {
        setAppointmentData((prevData) => ({
            ...prevData,
            [e.target.name]: e.target.value,
        }));
    };

    const handleHospitalChange = async (e) => {
        const hospitalId = e.target.value;
        setAppointmentData((prevData) => ({
            ...prevData,
            hospitalId,
            doctorId: "", // Reset doctor when hospital changes
        }));

        if (!hospitalId) {
            setDoctors([]);
            return;
        }

        try {
            const response = await get(`${endpoints.getDoctorsByHospitalId}/${hospitalId}`);
            setDoctors(Array.isArray(response.data) ? response.data : []);
        } catch (error) {
            console.error("Error fetching doctors:", error);
            setDoctors([]);
        }
    };

    const handleStartTimeChange = (e) => {
        const startTime = e.target.value;
        if (!startTime) return;

        let [hours, minutes] = startTime.split(":").map(Number);

        // Add 30 minutes
        minutes += 30;
        if (minutes >= 60) {
            minutes -= 60;
            hours += 1;
        }

        const endTime = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;

        setAppointmentData((prevData) => ({
            ...prevData,
            appointmentStartTime: startTime,
            appointmentEndTime: endTime,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await post(endpoints.addAppointment, appointmentData);
            alert(response.message || "Appointment added successfully!");
            setAppointmentData({
                appointmentDate: "",
                appointmentStartTime: "",
                appointmentEndTime: "",
                purposeOfVisit: "",
                notes: "",
                doctorId: "",
                hospitalId: "",
                type: "current",
            });
            setTimeout(()=>{
                navigate("/view_appointment")
            } , [2000])
        } catch (error) {
            console.error("Error adding appointment:", error);
            alert(error.message || "Failed to add appointment");
        }
    };

    return (
        <div className="container mt-5 p-4 bg-light rounded shadow-lg ms-3">
            <h2 className="mb-4 text-start text-primary">Add Appointment</h2>
            <form onSubmit={handleSubmit} className="p-3 bg-white rounded">
                {/* Hospital Selection */}
                <div className="mb-3">
                    <label className="form-label fw-bold">Select Hospital</label>
                    <select
                        className="form-select"
                        name="hospitalId"
                        value={appointmentData.hospitalId}
                        onChange={handleHospitalChange}
                        required
                    >
                        <option value="">Select Hospital</option>
                        {hospitals.map((hospital) => (
                            <option key={hospital.id} value={hospital.id}>
                                {hospital.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Doctor Selection (Disabled until hospital is selected) */}
                <div className="mb-3">
                    <label className="form-label fw-bold">Select Doctor</label>
                    <select
                        className="form-select"
                        name="doctorId"
                        value={appointmentData.doctorId}
                        onChange={handleChange}
                        required
                        disabled={!appointmentData.hospitalId}
                    >
                        <option value="">Select Doctor</option>
                        {doctors.map((doctor) => (
                            <option key={doctor.id} value={doctor.id}>
                                {doctor.fullName} {/* Changed from name to fullName */}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Appointment Type */}
                <div className="mb-3">
                    <label className="form-label fw-bold">Appointment Type</label>
                    <select
                        className="form-select"
                        name="type"
                        value={appointmentData.type}
                        onChange={handleChange}
                    >
                        <option value="current">Current Availability</option>
                        <option value="future">Future Appointment</option>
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
                            name="appointmentStartTime"
                            value={appointmentData.appointmentStartTime}
                            onChange={handleStartTimeChange}
                            required
                            step="900"
                            disabled={appointmentData.type === "future"} // Disable if future is selected

                        />
                    </div>
                </div>
                <div className="mb-3">
                    <label className="form-label fw-bold">End Time</label>
                    <input
                        type="time"
                        className="form-control"
                        name="appointmentEndTime"
                        value={appointmentData.appointmentEndTime}
                        readOnly // Prevents manual editing
                        required
                        disabled={appointmentData.type === "future"} // Disable if future is selected

                    />
                </div>

                {/* Purpose and Notes */}
                <div className="mb-3">
                    <label className="form-label fw-bold">Purpose of Visit</label>
                    <input
                        type="text"
                        className="form-control"
                        name="purposeOfVisit"
                        placeholder="Purpose of Visit"
                        value={appointmentData.purposeOfVisit}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label fw-bold">Notes</label>
                    <textarea
                        className="form-control"
                        name="notes"
                        placeholder="Additional Notes"
                        value={appointmentData.notes}
                        onChange={handleChange}
                        rows="3"
                    />
                </div>

                {/* Submit Button */}
                <button type="submit" className="btn btn-primary w-100">
                    Add Appointment
                </button>
            </form>
        </div>
    );
};

export default AddAppointment;
