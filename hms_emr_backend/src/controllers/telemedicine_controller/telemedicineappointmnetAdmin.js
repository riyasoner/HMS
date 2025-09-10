const db = require("../../../config/config");
const TelemedicineAppointment = db.telemedicineAppointment;
const Doctor = db.doctor;
const Patient = db.patient;
const { Op } = require("sequelize");
const moment = require("moment");
const Appointment = db.appointment;
const User = db.user;


const bookTeleAppointmentByAdmin = async (req, res) => {
    try {
        const {
            doctorId,
            appointmentDate,
            startTime,
            endTime,
            consultationType,
            status,
            reasonForVisit,
            patientId
        } = req.body;

        const hospitalId = req.user.hospitalId;

        // ✅ Validate input
        if (!doctorId || !appointmentDate || !startTime || !endTime || !patientId || !hospitalId) {
            return res.status(400).json({
                status: false,
                message: "Doctor ID, appointment date, start time, end time, patient ID, and hospital ID are required.",
            });
        }

        // ✅ Check if doctor exists and is of type 'doctor'
        const doctor = await User.findOne({ where: { id: doctorId, userType: 'doctor' } });
        if (!doctor) {
            return res.status(404).json({
                status: false,
                message: "Doctor not found with the given ID.",
            });
        }

        // ✅ Check if patient exists and is of type 'patient'
        const patient = await User.findOne({ where: { id: patientId, userType: 'patient' } });
        if (!patient) {
            return res.status(404).json({
                status: false,
                message: "Patient not found with the given ID.",
            });
        }

        // ✅ Check conflict in Appointment table
        const existingGeneralAppointment = await Appointment.findOne({
            where: {
                doctorId,
                appointmentDate,
                [Op.or]: [
                    { appointmentStartTime: { [Op.between]: [startTime, endTime] } },
                    { appointmentEndTime: { [Op.between]: [startTime, endTime] } },
                    {
                        appointmentStartTime: { [Op.lte]: startTime },
                        appointmentEndTime: { [Op.gte]: endTime }
                    }
                ]
            }
        });

        if (existingGeneralAppointment) {
            return res.status(409).json({
                status: false,
                message: "This time slot is already booked for the selected doctor. Please choose another time.",
            });
        }

        // ✅ Check conflict in TelemedicineAppointment table
        const existingTeleAppointment = await TelemedicineAppointment.findOne({
            where: {
                doctorId,
                appointmentDate,
                [Op.or]: [
                    { startTime: { [Op.between]: [startTime, endTime] } },
                    { endTime: { [Op.between]: [startTime, endTime] } },
                    {
                        startTime: { [Op.lte]: startTime },
                        endTime: { [Op.gte]: endTime }
                    }
                ]
            }
        });

        if (existingTeleAppointment) {
            return res.status(409).json({
                status: false,
                message: "This time slot is already booked for the selected doctor. Please choose another time.",
            });
        }

        // ✅ Book new telemedicine appointment
        const newAppointment = await TelemedicineAppointment.create({
            doctorId,
            appointmentDate,
            startTime,
            endTime,
            consultationType,
            status,
            reasonForVisit,
            patientId,
            hospitalId
        });

        res.status(201).json({
            status: true,
            message: "Appointment booked successfully by admin.",
            data: newAppointment
        });

    } catch (error) {
        console.error("Error booking appointment by admin:", error);
        res.status(500).json({
            status: false,
            message: "Failed to book appointment by admin",
            error: error.message
        });
    }
};

const getTeleAppointmentsByAdmin = async (req, res) => {
    try {
        const hospitalId = req.user.hospitalId;

        if (!hospitalId) {
            return res.status(400).json({
                status: false,
                message: "Hospital ID not found in user data.",
            });
        }

        // 📌 Pagination setup
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        // 📌 Fetch appointments with pagination
        const { count, rows: appointments } = await TelemedicineAppointment.findAndCountAll({
            where: { hospitalId },
            include: [
                {
                    model: Doctor,
                },
                {
                    model: Patient,
                }
            ],
            order: [['appointmentDate', 'DESC'], ['startTime', 'ASC']],
            limit,
            offset
        });

        res.status(200).json({
            status: true,
            message: "Appointments fetched successfully",
            data: appointments,
            pagination: {
                totalRecords: count,
                currentPage: page,
                totalPages: Math.ceil(count / limit),
                limit
            }
        });

    } catch (error) {
        console.error("Error fetching appointments:", error);
        res.status(500).json({
            status: false,
            message: "Failed to fetch appointments",
            error: error.message
        });
    }
};

const updateTeleAppointmentByAdmin = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            doctorId,
            appointmentDate,
            startTime,
            endTime,
            consultationType,
            status,
            reasonForVisit
        } = req.body;

        const hospitalId = req.user.hospitalId;

        // ✅ Validate required fields
        if (!doctorId || !appointmentDate || !startTime || !endTime || !hospitalId) {
            return res.status(400).json({
                status: false,
                message: "Doctor ID, appointment date, start time, end time, and hospital ID are required."
            });
        }

        // ✅ Check if appointment exists
        const appointment = await TelemedicineAppointment.findByPk(id);

        if (!appointment) {
            return res.status(404).json({
                status: false,
                message: "Appointment not found"
            });
        }

        // ✅ Check if doctor exists and is of type 'doctor'
        const doctor = await User.findOne({ where: { id: doctorId, userType: 'doctor' } });

        if (!doctor) {
            return res.status(404).json({
                status: false,
                message: "Doctor not found with the given ID"
            });
        }

        // ✅ Optional: Check if time slot is already booked (excluding current appointment)
        const conflict = await TelemedicineAppointment.findOne({
            where: {
                id: { [Op.ne]: id },
                doctorId,
                appointmentDate,
                [Op.or]: [
                    { startTime: { [Op.between]: [startTime, endTime] } },
                    { endTime: { [Op.between]: [startTime, endTime] } },
                    {
                        startTime: { [Op.lte]: startTime },
                        endTime: { [Op.gte]: endTime }
                    }
                ]
            }
        });

        if (conflict) {
            return res.status(409).json({
                status: false,
                message: "The selected time slot is already booked for this doctor. Please choose another time."
            });
        }

        // ✅ Update the appointment
        await appointment.update({
            doctorId,
            appointmentDate,
            startTime,
            endTime,
            consultationType,
            status,
            reasonForVisit,
            hospitalId // in case you want to track updates with hospital context
        });

        res.status(200).json({
            status: true,
            message: "Appointment updated successfully by admin",
            data: appointment
        });

    } catch (error) {
        console.error("Error updating appointment by admin:", error);
        res.status(500).json({
            status: false,
            message: "Failed to update appointment",
            error: error.message
        });
    }
};

module.exports = {
    bookTeleAppointmentByAdmin,
    getTeleAppointmentsByAdmin,
    updateTeleAppointmentByAdmin
}