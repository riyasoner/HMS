import { useState, useEffect, useCallback } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { useNavigate } from "react-router-dom";

const OutAppointment = ({ onClose }) => {
    const [appointmentData, setAppointmentData] = useState({
        fullName: "",
        email: "",
        phoneNumber: "",
        gender: "",
        age: "",
        appointmentDate: "",
        appointmentStartTime: "",
        appointmentEndTime: "",
        purposeOfVisit: "",
        notes: "",
        doctorId: "",
        hospitalId: "",
        type: "future",
    });
    const [isFutureAppointment, setIsFutureAppointment] = useState(false);

    const navigate = useNavigate();
    const [hospitals, setHospitals] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [errors, setErrors] = useState({});
    const { get, post } = useApi();

    const fetchHospitals = useCallback(async () => {
        try {
            const response = await get(endpoints.getAllHospitals);
            setHospitals(Array.isArray(response.data) ? response.data : []);
        } catch (error) {
            console.error("Error fetching hospitals:", error);
            setHospitals([]);
        }
    }, []);

    useEffect(() => {
        fetchHospitals();
    }, [fetchHospitals]);

    const validateForm = () => {
        let newErrors = {};
        if (!appointmentData.fullName.trim()) newErrors.fullName = "Full Name is required.";
        if (!appointmentData.email.includes("@")) newErrors.email = "Enter a valid email.";
        if (!appointmentData.phoneNumber.match(/^\d{10}$/)) newErrors.phoneNumber = "Enter a valid 10-digit phone number.";
        if (!appointmentData.gender) newErrors.gender = "Please select a gender.";
        if (appointmentData.age <= 0 || appointmentData.age > 120) newErrors.age = "Enter a valid age.";
        if (!appointmentData.hospitalId) newErrors.hospitalId = "Please select a hospital.";
        if (!appointmentData.doctorId) newErrors.doctorId = "Please select a doctor.";
        if (!appointmentData.appointmentDate) newErrors.appointmentDate = "Appointment date is required.";
        if (!appointmentData.appointmentStartTime) newErrors.appointmentStartTime = "Start time is required.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "appointmentDate") {
            const selectedDate = new Date(value);
            const currentDate = new Date();
            const oneMonthLater = new Date();
            oneMonthLater.setMonth(currentDate.getMonth() + 1);

            const isFuture = selectedDate > oneMonthLater;
            setIsFutureAppointment(isFuture);
        }

        setAppointmentData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleHospitalChange = async (e) => {
        const hospitalId = e.target.value;
        if (appointmentData.hospitalId === hospitalId) return;
        setAppointmentData((prevData) => ({ ...prevData, hospitalId, doctorId: "" }));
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
        console.log("Selected Start Time:", startTime); // Debugging log
    
        let [hours, minutes] = startTime.split(":").map(Number);
        minutes += 30;
        if (minutes >= 60) {
            minutes -= 60;
            hours += 1;
        }
        if (hours >= 24) hours = 0;
    
        const endTime = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
        
        setAppointmentData((prevData) => ({ 
            ...prevData, 
            appointmentStartTime: startTime, 
            appointmentEndTime: endTime 
        }));
    };
        const handleDateChange = (e) => {
        const selectedDate = new Date(e.target.value);
        const currentDate = new Date();
        currentDate.setMonth(currentDate.getMonth() + 1); // 1 month ahead

        const isFuture = selectedDate > currentDate;
        setIsFutureAppointment(isFuture); // Update state properly

        setAppointmentData((prev) => ({ ...prev, appointmentDate: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        try {
            const response = await post(endpoints.addOutsideAppointment, appointmentData);
            alert(response.message || "Appointment added successfully!");
            setAppointmentData({
                fullName: "",
                email: "",
                phoneNumber: "",
                gender: "",
                age: "",
                appointmentDate: "",
                appointmentStartTime: "",
                appointmentEndTime: "",
                purposeOfVisit: "",
                notes: "",
                doctorId: "",
                hospitalId: "",
                type: "future",
            });
            setIsFutureAppointment("")
            setErrors({});
        } catch (error) {
            console.error("Error adding appointment:", error);
            alert(error.message || "Failed to add appointment");
        }
    };

    const handleClose = () => {
        if (onClose) {
            onClose();
        } else {
            navigate("/hms");
        }
    };

    return (
        <div className="container mt-5 p-4 bg-light rounded shadow-lg">
            <div className="d-flex justify-content-between align-items-center">
                <h2 className="mb-4 text-start text-primary">Add Appointment</h2>
                <button className="btn btn-light border-0" onClick={handleClose}>✖</button>
            </div>
            {isFutureAppointment && (
                <div className="col-md-12">
                    <p className="text-warning fw-bold">This is a future appointment. Start and end times are not required.</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="p-3 bg-white rounded">
                <div className="row mb-3">
                    <div className="col-md-4">
                        <label className="form-label fw-bold">Hospital</label>
                        <select className="form-select" name="hospitalId" value={appointmentData.hospitalId} onChange={handleHospitalChange} required>
                            <option value="">Select Hospital</option>
                            {hospitals.map((hospital) => (
                                <option key={hospital.id} value={hospital.id}>{hospital.name}</option>
                            ))}
                        </select>
                        {errors.hospitalId && <div className="text-danger">{errors.hospitalId}</div>}
                    </div>
                    <div className="col-md-4">
                        <label className="form-label fw-bold">Doctor</label>
                        <select className="form-select" name="doctorId" value={appointmentData.doctorId} onChange={handleChange} required disabled={!appointmentData.hospitalId}>
                            <option value="">Select Doctor</option>
                            {doctors.map((doctor) => (
                                <option key={doctor.id} value={doctor.id}>{doctor.fullName}</option>
                            ))}
                        </select>
                        {errors.doctorId && <div className="text-danger">{errors.doctorId}</div>}
                    </div>
                    <div className="col-md-4">
                        <label className="form-label fw-bold">Appointment Date</label>
                        <input type="date" className="form-control" name="appointmentDate" value={appointmentData.appointmentDate} onChange={handleChange} required />
                        {errors.appointmentDate && <div className="text-danger">{errors.appointmentDate}</div>}
                    </div>
                </div>

                {!isFutureAppointment && (
                    <div className="row mb-3">
                        <div className="col-md-6">
                            <label className="form-label fw-bold">Start Time</label>
                            <input
    type="time"
    className="form-control"
    name="appointmentStartTime"
    value={appointmentData.appointmentStartTime}
    onChange={handleStartTimeChange}  // This must be correctly handled
    required
/>
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-bold">End Time</label>
                            <input
                                type="time"
                                className="form-control"
                                name="appointmentEndTime"
                                value={appointmentData.appointmentEndTime}
                                disabled
                            />
                        </div>
                    </div>
                )}
                <div className="mb-3">
                    <label className="form-label fw-bold">Purpose of Visit</label>
                    <textarea className="form-control" name="purposeOfVisit" value={appointmentData.purposeOfVisit} onChange={handleChange} required></textarea>
                    {errors.purposeOfVisit && <div className="text-danger">{errors.purposeOfVisit}</div>}
                </div>


                <div className="row mb-3">
                    <div className="col-md-4">
                        <label className="form-label fw-bold">Full Name</label>
                        <input type="text" className="form-control" name="fullName" value={appointmentData.fullName} onChange={handleChange} required />
                        {errors.fullName && <div className="text-danger">{errors.fullName}</div>}
                    </div>
                    <div className="col-md-4">
                        <label className="form-label fw-bold">Email</label>
                        <input type="email" className="form-control" name="email" value={appointmentData.email} onChange={handleChange} required />
                        {errors.email && <div className="text-danger">{errors.email}</div>}
                    </div>
                    <div className="col-md-4">
                        <label className="form-label fw-bold">Phone Number</label>
                        <input type="text" className="form-control" name="phoneNumber" value={appointmentData.phoneNumber} onChange={handleChange} required />
                        {errors.phoneNumber && <div className="text-danger">{errors.phoneNumber}</div>}
                    </div>
                </div>
                <div className="row mb-3">
                    <div className="col-md-6">
                        <label className="form-label fw-bold">Gender</label>
                        <select className="form-select" name="gender" value={appointmentData.gender} onChange={handleChange} required>
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                        {errors.gender && <div className="text-danger">{errors.gender}</div>}
                    </div>
                    <div className="col-md-6">
                        <label className="form-label fw-bold">Age</label>
                        <input type="number" className="form-control" name="age" value={appointmentData.age} onChange={handleChange} min="1" max="120" required />
                        {errors.age && <div className="text-danger">{errors.age}</div>}
                    </div>
                </div>
                <button type="submit" className="btn btn-primary w-100">Add Appointment</button>
            </form>
        </div>
    );
};

export default OutAppointment;
