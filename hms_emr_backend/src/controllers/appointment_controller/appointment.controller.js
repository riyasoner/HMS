const db = require("../../../config/config");
const { Op } = require("sequelize");
const moment = require("moment");
const Sequelize = require("sequelize")
const Patient = db.patient;
const User = db.user;
const Appointment = db.appointment;
const Doctor = db.doctor;
const doctor_availability = db.doctor_availability;
const bcrypt = require("bcryptjs");
const { sendEmail } = require("../../utils/mailService"); // Function to send email
const crypto = require("crypto");
const { createFhirAppointment } = require("../../services/appointmentFhirService"); // update path as needed

const add_appointment = async (req, res) => {
    try {
        const { doctorId, patientId, appointmentDate, appointmentStartTime, appointmentEndTime, purposeOfVisit, notes, type,appointmentType } = req.body;
        const { id: userId, userType } = req.user;
        const hospitalId = req.user.hospitalId;
        let finalDoctorId = doctorId;
        let finalPatientId = patientId;

        if (userType === "patient") {
            finalPatientId = userId;
        } else if (userType === "doctor") {
            finalDoctorId = userId;
        }

        if (!finalDoctorId || !finalPatientId || !appointmentDate || !appointmentStartTime || !appointmentEndTime || !purposeOfVisit) {
            return res.status(400).json({
                status: false,
                message: "All required fields must be provided.",
            });
        }

        if (type !== "future") {
            // Fetch doctor's availability schedule for that day
            const doctorSchedule = await doctor_availability.findOne({
                where: {
                    doctorId: finalDoctorId,
                    dayOfWeek: moment(appointmentDate).format("dddd"),
                },
            });

            if (!doctorSchedule) {
                return res.status(400).json({
                    status: false,
                    message: "The doctor has no availability set for this day.",
                });
            }

            // **Check if the doctor is available**
            if (!doctorSchedule.isAvailable) {
                return res.status(400).json({
                    status: false,
                    message: "The doctor is not available on this day.",
                });
            }

            // Check for existing appointment conflicts
            const existingAppointment = await Appointment.findOne({
                where: {
                    doctorId: finalDoctorId,
                    [Op.and]: [
                        Sequelize.where(Sequelize.fn('DATE', Sequelize.col('appointmentDate')), '=', moment(appointmentDate).format("YYYY-MM-DD")),
                        {
                            [Op.or]: [
                                {
                                    appointmentStartTime: {
                                        [Op.between]: [appointmentStartTime, appointmentEndTime],
                                    },
                                },
                                {
                                    appointmentEndTime: {
                                        [Op.between]: [appointmentStartTime, appointmentEndTime],
                                    },
                                },
                                {
                                    [Op.and]: [
                                        { appointmentStartTime: { [Op.lte]: appointmentStartTime } },
                                        { appointmentEndTime: { [Op.gte]: appointmentEndTime } },
                                    ],
                                },
                            ],
                        },
                    ],
                },
            });

            if (existingAppointment) {
                return res.status(400).json({
                    status: false,
                    message: "This time slot is already booked for the doctor.",
                });
            }

            // Check if the doctor is available in the given time slot
            const startTime = moment(doctorSchedule.startTime, "HH:mm");
            const endTime = moment(doctorSchedule.endTime, "HH:mm");
            const requestedStartTime = moment(appointmentStartTime, "HH:mm");
            const requestedEndTime = moment(appointmentEndTime, "HH:mm");

            if (!(requestedStartTime.isBetween(startTime, endTime, null, "[)") && requestedEndTime.isBetween(startTime, endTime, null, "[)"))) {
                return res.status(400).json({
                    status: false,
                    message: "The doctor is not available in the selected time slot.",
                });
            }
        }

        // Directly create the appointment (no availability check for "custom" type)
        const newAppointment = await Appointment.create({
            doctorId: finalDoctorId,
            patientId: finalPatientId,
            appointmentDate,
            appointmentStartTime,
            appointmentEndTime,
            purposeOfVisit,
            notes,
            userId,
            type,
            hospitalId,
            appointmentType
        });
        createFhirAppointment(newAppointment); 

        return res.status(201).json({
            status: true,
            message: "Appointment booked successfully!",
            data: newAppointment,
        });

    } catch (error) {
        console.error("Error booking appointment:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while booking the appointment.",
        });
    }
};


const addOutsideAppointment = async (req, res) => {
    try {
        const {
            appointmentDate,
            appointmentStartTime,
            appointmentEndTime,
            doctorId,
            email,
            hospitalId,
            notes,
            phoneNumber,
            purposeOfVisit,
            type,
            fullName,
            gender,
            age
        } = req.body;

        if (!email || !fullName || !appointmentDate || !appointmentStartTime || !doctorId || !hospitalId) {
            return res.status(400).json({ message: "Missing required fields. Please provide all necessary details." });
        }

        let user = await User.findOne({ where: { email } });
        let generatedPassword = null;
        let isNewUser = false;
        let emailMessage = "";

        if (!user) {
            // Create a new user
            generatedPassword = crypto.randomBytes(6).toString("hex");
            const hashedPassword = await bcrypt.hash(generatedPassword, 10);

            try {
                user = await User.create({
                    name: fullName,
                    email,
                    phoneNo: phoneNumber,
                    password: hashedPassword,
                    userType: "patient",
                    gender,
                });

                isNewUser = true;
                emailMessage = `Dear User,\n\nYour patient account has been successfully created.\n\nLogin Credentials:\nEmail: ${email}\nPassword: ${generatedPassword}\n\nPlease log in and change your password immediately.\n\nBest regards,\nHospital Management System`;
            } catch (err) {
                console.error("Error creating user:", err);
                return res.status(500).json({ message: "Failed to create user.", error: err.message });
            }
        } else {
            emailMessage = `Dear User,\n\nYour appointment has been successfully booked.\n\nAppointment Details:\nDate: ${appointmentDate}\nTime: ${appointmentStartTime} - ${appointmentEndTime}\n\nBest regards,\nHospital Management System`;
        }

        let patient = await Patient.findOne({ where: { id: user.id } });

        if (!patient) {
            try {
                patient = await Patient.create({
                    id: user.id,
                    userId: user.id,
                    fullName,
                    hospitalId,
                    phoneNumber,
                    email,
                    age,
                    gender,

                });
            } catch (err) {
                console.error("Error creating patient record:", err);
                return res.status(500).json({ message: "Failed to create patient record.", error: err.message });
            }
        }

        // Check if the appointment already exists for the same date & time
        const existingAppointment = await Appointment.findOne({
            where: { appointmentDate, appointmentStartTime, doctorId }
        });

        if (existingAppointment) {
            return res.status(400).json({ message: "An appointment already exists for this date and time with the selected doctor." });
        }

        let appointment;
        try {
            appointment = await Appointment.create({
                appointmentDate,
                appointmentStartTime,
                appointmentEndTime,
                doctorId,
                hospitalId,
                patientId: patient.id,
                purposeOfVisit,
                notes,
                type,
                userId: user.id,
            });
        } catch (err) {
            console.error("Error creating appointment:", err);
            return res.status(500).json({ message: "Failed to book the appointment.", error: err.message });
        }

        // Send Email and Check Response
        const emailResponse = await sendEmail(email, "Appointment Details", emailMessage);

        if (!emailResponse.success) {
            console.error("Failed to send email:", emailResponse.error);
            return res.status(201).json({
                message: "Appointment booked successfully, but email sending failed.",
                appointment,
                emailSent: false,
                emailError: emailResponse.error
            });
        }

        return res.status(201).json({
            message: isNewUser
                ? `Appointment added successfully! Login credentials have been sent to ${email}. Your password is ${generatedPassword}. Please save it, as it will only be shown once.`
                : "Appointment added successfully! Confirmation email sent.",
            appointment,
            emailSent: true
        });

    } catch (error) {
        console.error("Unexpected error:", error);
        return res.status(500).json({ message: "Something went wrong.", error: error.message });
    }
};


const get_appointments_by_doctor = async (req, res) => {
    try {
        const userType = req.user.userType;
        const userId = req.user.id;
        const { id } = req.query;  // ✅ Fetch id from query parameters

        let whereCondition = {};

        // ✅ Admin: Get appointments for specific doctor (if id is provided) or all doctors
        if (userType === "admin") {
            if (id) {
                whereCondition.doctorId = id;  // Fetch appointments by given doctor ID
            } else {
                whereCondition = {};  // Fetch all doctors' appointments
            }
        } 
        // ✅ Doctor: Get only the logged-in doctor's appointments
        else if (userType === "doctor") {
            whereCondition.doctorId = userId;
        } else {
            return res.status(403).json({ status: false, message: "Unauthorized access" });
        }

        const appointments = await Appointment.findAll({
            where: whereCondition,
            include: [
                { model: Patient, attributes: ['fullName', 'age', 'gender', 'id'] },
                { model: User, attributes: ['firstName', 'lastName', 'email'] }
            ],
            order: [['appointmentDate', 'ASC'], ['appointmentStartTime', 'DESC']]
        });

        if (!appointments.length) {
            return res.status(404).json({ status: false, message: 'No appointments found' });
        }

        return res.status(200).json({ status: true, data: appointments });

    } catch (error) {
        console.error("Error fetching appointments:", error);
        return res.status(500).json({ status: false, message: 'An error occurred while fetching appointments' });
    }
};
const get_appointments_by_patient = async (req, res) => {
    try {
        const id = req.user.id;
        const appointments = await Appointment.findAll({
            where: { patientId: id },
            include: [
                { model: Doctor, attributes: ['fullName', 'specialization'] },
                { model: User, attributes: ['firstName', 'lastName', 'email'] }
            ],
            order: [['id', 'DESC']]

        });

        if (!appointments.length) {
            return res.status(404).json({ status: false, message: 'No appointments found for this patient' });
        }

        return res.status(200).json({ status: true, data: appointments });
    } catch (error) {
        console.error("Error fetching appointments:", error);
        return res.status(500).json({ status: false, message: 'An error occurred while fetching appointments' });
    }
};

const get_appointments_by_hospital = async (req, res) => {
    try {
        const { id } = req.params;

        const doctors = await Doctor.findAll({
            where: { hospitalId: id },
            include: [{ model: Appointment, include: [{ model: Patient }] }]
        });

        return res.status(200).json({
            status: true,
            message: "Appointments retrieved successfully.",
            data: doctors
        });
    } catch (error) {
        console.error("Error fetching appointments:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching appointments.",
        });
    }
};
const get_all_appointments = async (req, res) => {
    try {
        const appointments = await Appointment.findAll({
            include: [
                { model: Doctor },
                { model: Patient }
            ]
        });

        return res.status(200).json({
            status: true,
            message: "Appointments retrieved successfully.",
            data: appointments
        });
    } catch (error) {
        console.error("Error fetching appointments:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching appointments.",
        });
    }
};
const update_appointment = async (req, res) => {
    try {
        const { id } = req.params;
        const { user } = req;

        const appointment = await Appointment.findOne({ where: { id } });
        if (!appointment) {
            return res.status(404).json({ status: false, message: "Appointment not found." });
        }
        // Assign the user ID based on userType
        if (user.userType === "doctor") {
            req.body.doctorId = user.id;
        } else if (user.userType === "patient") {
            req.body.patientId = user.id;
        }

        await appointment.update(req.body);

        return res.status(200).json({
            status: true,
            message: "Appointment updated successfully.",
            data: appointment
        });
    } catch (error) {
        console.error("Error updating appointment:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while updating appointment.",
            error: error.message,
            code: error.code || "INTERNAL_SERVER_ERROR"
        });
    }
};
const delete_appointment = async (req, res) => {
    try {
        const { id } = req.params;

        const appointment = await Appointment.findByPk(id);
        if (!appointment) {
            return res.status(404).json({
                status: false,
                message: 'Appointment not found.'
            });
        }

        await appointment.destroy();

        return res.status(200).json({
            status: true,
            message: 'Appointment deleted successfully!'
        });
    } catch (error) {
        console.error("Error deleting appointment:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while deleting the appointment.'
        });
    }
};
const cancel_appointment = async (req, res) => {
    try {
        const { id } = req.params; 

        const appointment = await Appointment.findOne({ where: { id } });

        if (!appointment) {
            return res.status(404).json({ status: false, message: "Appointment not found." });
        }

        await appointment.update({ status: "canceled" });

        return res.status(200).json({
            status: true,
            message: "Appointment canceled successfully.",
            data: appointment,
        });
    } catch (error) {
        console.error("Error canceling appointment:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while canceling the appointment.",
            error: error.message,
            code: error.code || "INTERNAL_SERVER_ERROR",
        });
    }
};

const available_slots = async (req, res) => {
    try {
        const { doctorId, date } = req.query;

        if (!doctorId || !date) {
            return res.status(400).json({ message: "Doctor ID and Date are required" });
        }

        // Check if the doctor is available
        const doctor = await Doctor.findOne({
            where: { id: doctorId },
        });

        if (!doctor) {
            return res.status(404).json({ message: "Doctor is not available" });
        }

        // Get doctor's availability schedule
        const schedule = await doctor_availability.findOne({
            where: { doctorId },
        });

        if (!schedule) {
            return res.status(404).json({ message: "No available slots for this doctor" });
        }

        const { startTime, endTime, slotDuration } = schedule;

        // Get already booked appointments for the given date
        const bookedAppointments = await Appointment.findAll({
            where: { doctorId, appointmentDate: date },
        });

        // Convert booked times into a Set for fast lookup
        const bookedTimes = new Set(
            bookedAppointments.map((appointment) => appointment.appointmentTime)
        );

        // Function to generate available time slots
        const generateTimeSlots = (start, end, duration) => {
            const slots = [];
            let currentTime = new Date(`2000-01-01T${start}`);
            const endTimeObj = new Date(`2000-01-01T${end}`);

            while (currentTime < endTimeObj) {
                const slotStr = currentTime.toTimeString().substring(0, 5);
                if (!bookedTimes.has(slotStr)) {
                    slots.push(slotStr);
                }
                currentTime.setMinutes(currentTime.getMinutes() + duration);
            }
            return slots;
        };

        // Generate available slots
        const availableSlots = generateTimeSlots(startTime, endTime, slotDuration);

        res.json({ availableSlots });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
const get_appointments_by_patientId = async (req, res) => {
    try {
        const { patientId } = req.query; // Get patientId from query parameters

        if (!patientId) {
            return res.status(400).json({ status: false, message: 'Patient ID is required' });
        }

        const appointments = await Appointment.findAll({
            where: { patientId },
            include: [
                { model: Doctor, attributes: ['fullName', 'specialization'] },
                { model: User, attributes: ['firstName', 'lastName', 'email'] }
            ]
        });

        if (!appointments.length) {
            return res.status(404).json({ status: false, message: 'No appointments found for this patient' });
        }

        return res.status(200).json({ status: true, data: appointments });
    } catch (error) {
        console.error("Error fetching appointments:", error);
        return res.status(500).json({ status: false, message: 'An error occurred while fetching appointments' });
    }
};
const reschedule_appointment = async (req, res) => {
    try {
        const { appointmentId } = req.params;
        const { appointmentDate, appointmentStartTime, appointmentEndTime } = req.body;


        const appointment = await Appointment.findOne({ where: { id: appointmentId } });
        if (!appointment) {
            return res.status(404).json({ status: false, message: "Appointment not found." });
        }

        const dayName = new Date(appointmentDate).toLocaleString("en-US", { weekday: "long" });

        // Check doctor's availability using day name
        const doctorAvailability = await doctor_availability.findOne({
            where: {
                doctorId: appointment.doctorId,
                dayOfWeek: dayName, // Matching against stored day name
                startTime: { [Op.lte]: appointmentStartTime },
                endTime: { [Op.gte]: appointmentEndTime },
            },
        });

        if (!doctorAvailability) {
            return res.status(400).json({ status: false, message: `Doctor is not available on ${dayName} at the selected time.` });
        }

        // Check if the new time slot is already booked by another appointment
        const existingAppointment = await Appointment.findOne({
            where: {
                doctorId: appointment.doctorId,
                appointmentDate: appointmentDate,
                [Op.or]: [
                    { appointmentStartTime: { [Op.between]: [appointmentStartTime, appointmentEndTime] } },
                    { appointmentEndTime: { [Op.between]: [appointmentStartTime, appointmentEndTime] } },
                    {
                        [Op.and]: [
                            { appointmentStartTime: { [Op.lte]: appointmentStartTime } },
                            { appointmentEndTime: { [Op.gte]: appointmentEndTime } },
                        ],
                    },
                ],
                id: { [Op.ne]: appointmentId }, // Ensure it's not checking against itself
            },
        });

        if (existingAppointment) {
            return res.status(400).json({ status: false, message: "Selected time slot is already booked." });
        }

        // Update appointment
        appointment.appointmentDate = appointmentDate;
        appointment.appointmentStartTime = appointmentStartTime;
        appointment.appointmentEndTime = appointmentEndTime;
        await appointment.save();

        return res.status(200).json({
            status: true,
            message: "Appointment rescheduled successfully.",
            appointment,
        });

    } catch (error) {
        console.error("Error rescheduling appointment:", error);
        return res.status(500).json({ status: false, message: "An error occurred while rescheduling." });
    }
};
const get_appointments = async (req, res) => {
    try {
        const { filterType, day, month, year } = req.query;
        const { userType } = req.user;
        const userId = req.user.id;

        if (!userId || !userType) {
            return res.status(400).json({
                status: false,
                message: "User ID and userType are required.",
            });
        }

        // Default to current month and year if not provided
        const targetMonth = month ? parseInt(month) - 1 : moment().month();
        const targetYear = year ? parseInt(year) : moment().year();

        let startDate, endDate;

        if (filterType === "daily") {
            // If daily, fetch for that exact day
            if (!day) {
                return res.status(400).json({
                    status: false,
                    message: "Day parameter is required for 'daily' filter.",
                });
            }
            startDate = moment().year(targetYear).month(targetMonth).date(parseInt(day)).startOf("day").toDate();
            endDate = moment().year(targetYear).month(targetMonth).date(parseInt(day)).endOf("day").toDate();
        } else if (filterType === "weekly") {
            startDate = moment().year(targetYear).month(targetMonth).startOf("week").toDate();
            endDate = moment().year(targetYear).month(targetMonth).endOf("week").toDate();
        } else if (filterType === "monthly") {
            startDate = moment().year(targetYear).month(targetMonth).startOf("month").toDate();
            endDate = moment().year(targetYear).month(targetMonth).endOf("month").toDate();
        } else {
            return res.status(400).json({
                status: false,
                message: "Invalid filterType. Use 'daily', 'weekly', or 'monthly'.",
            });
        }

        let whereCondition = { appointmentDate: { [Op.between]: [startDate, endDate] } };
        let includeModel, nameField;

        if (userType === "patient") {
            whereCondition.patientId = userId;
            includeModel = { model: Doctor, attributes: ["id", "fullName"] };
            nameField = "doctor";
        } else if (userType === "doctor") {
            whereCondition.doctorId = userId;
            includeModel = { model: Patient, attributes: ["id", "fullName"] };
            nameField = "patient";
        } else {
            return res.status(403).json({
                status: false,
                message: "Unauthorized access.",
            });
        }

        const appointments = await Appointment.findAll({
            where: whereCondition,
            attributes: ["id", "appointmentDate", "appointmentStartTime", "appointmentEndTime", "purposeOfVisit", "status", "notes"],
            include: [includeModel],
            order: [["appointmentDate", "ASC"], ["appointmentStartTime", "ASC"]],
        });

        return res.status(200).json({
            status: true,
            message: `${userType.charAt(0).toUpperCase() + userType.slice(1)}'s ${filterType} appointments retrieved successfully.`,
            data: appointments.map((app) => ({
                id: app.id,
                userId: app[nameField]?.id || null,
                userName: app[nameField]?.fullName || "Unknown",
                appointmentDate: app.appointmentDate,
                appointmentStartTime: app.appointmentStartTime,
                appointmentEndTime: app.appointmentEndTime,
                purposeOfVisit: app.purposeOfVisit,
                status: app.status,
                notes: app.notes,
            })),
        });
    } catch (error) {
        console.error("Error fetching appointments:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching appointments.",
        });
    }
};
const get_appointments_by_admin = async (req, res) => {
    try {
        const { filterType, month, year, day } = req.query;
        const { userType, id: userId } = req.user;

        // Ensure the user is an admin
        if (userType !== "admin") {
            return res.status(403).json({
                status: false,
                message: "Unauthorized access. Only admins can retrieve appointments.",
            });
        }

        if (!userId) {
            return res.status(400).json({
                status: false,
                message: "User ID is required.",
            });
        }

        let startDate, endDate;

        // Convert month and year to integers
        const parsedMonth = parseInt(month, 10);
        const parsedYear = parseInt(year, 10);
        const parsedDay = parseInt(day, 10);

        if (!parsedYear || !parsedMonth || parsedMonth < 1 || parsedMonth > 12) {
            return res.status(400).json({
                status: false,
                message: "Invalid month or year provided.",
            });
        }

        switch (filterType) {
            case "daily":
                if (!parsedDay || parsedDay < 1 || parsedDay > 31) {
                    return res.status(400).json({
                        status: false,
                        message: "Invalid day provided for daily filter.",
                    });
                }
                startDate = moment(`${parsedYear}-${parsedMonth}-${parsedDay}`, "YYYY-M-D").startOf("day").toDate();
                endDate = moment(startDate).endOf("day").toDate();
                break;

            case "weekly":
                startDate = moment(`${parsedYear}-${parsedMonth}-01`, "YYYY-M-D").startOf("week").toDate();
                endDate = moment(startDate).endOf("week").toDate();
                break;

            case "monthly":
                startDate = moment(`${parsedYear}-${parsedMonth}-01`, "YYYY-M-D").startOf("month").toDate();
                endDate = moment(startDate).endOf("month").toDate();
                break;

            default:
                return res.status(400).json({
                    status: false,
                    message: "Invalid filterType. Use 'daily', 'weekly', or 'monthly'.",
                });
        }

        // Find the admin's hospital ID
        const adminUser = await User.findOne({
            where: { id: userId },
            attributes: ["hospitalId"],
        });

        if (!adminUser || !adminUser.hospitalId) {
            return res.status(400).json({
                status: false,
                message: "Admin does not have an associated hospital.",
            });
        }

        // Get all doctors in the admin's hospital
        const hospitalDoctors = await Doctor.findAll({
            where: { hospitalId: adminUser.hospitalId },
            attributes: ["id"],
        });

        const doctorIds = hospitalDoctors.map((doc) => doc.id);
        if (!doctorIds.length) {
            return res.status(404).json({
                status: false,
                message: "No doctors found for this hospital.",
            });
        }

        // Fetch appointments for all doctors in this hospital
        const appointments = await Appointment.findAll({
            where: {
                doctorId: doctorIds,
                appointmentDate: { [Op.between]: [startDate, endDate] },
            },
            attributes: [
                "id",
                "appointmentDate",
                "appointmentStartTime",
                "appointmentEndTime",
                "purposeOfVisit",
                "status",
                "notes"
            ],
            include: [
                {
                    model: Patient,
                    attributes: ["id", "fullName"],
                },
                {
                    model: Doctor,
                    attributes: ["id", "fullName"],
                },
            ],
            order: [["appointmentDate", "ASC"], ["appointmentStartTime", "ASC"]],
        });

        if (!appointments.length) {
            return res.status(404).json({
                status: false,
                message: `No ${filterType} appointments found.`,
            });
        }

        return res.status(200).json({
            status: true,
            message: `Admin's ${filterType} appointments retrieved successfully.`,
            data: appointments.map((app) => ({
                id: app.id,
                patientId: app.patient?.id || null,
                patientName: app.patient?.fullName || "Unknown",
                doctorId: app.doctor?.id || null,
                doctorName: app.doctor?.fullName || "Unknown",
                appointmentDate: app.appointmentDate,
                appointmentStartTime: app.appointmentStartTime,
                appointmentEndTime: app.appointmentEndTime,
                purposeOfVisit: app.purposeOfVisit,
                status: app.status,
                notes: app.notes,
            })),
        });
    } catch (error) {
        console.error("Error fetching appointments:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching appointments.",
        });
    }
};
const get_appointment_history_for_admin = async (req, res) => {
    try {
        const userType = req.user.userType;
        const userId = req.user.id;

        if (userType !== "admin") {
            return res.status(403).json({ status: false, message: "Unauthorized access" });
        }

        // Fetch admin user to get associated hospitalId
        const adminUser = await User.findOne({ where: { id: userId } });
        if (!adminUser || !adminUser.hospitalId) {
            return res.status(404).json({ status: false, message: "Admin's hospital not found" });
        }

        const hospitalId = adminUser.hospitalId;

        const appointments = await Appointment.findAll({
            include: [
                {
                    model: Doctor,
                    where: { hospitalId: hospitalId },
                },
                {
                    model: Patient,
                },
                {
                    model: User,
                }
            ],
            order: [['appointmentDate', 'DESC'], ['appointmentStartTime', 'DESC']]
        });

        if (!appointments.length) {
            return res.status(404).json({ status: false, message: 'No appointments found for this hospital' });
        }

        return res.status(200).json({ status: true, data: appointments });

    } catch (error) {
        console.error("Error fetching appointment history:", error);
        return res.status(500).json({ status: false, message: 'An error occurred while fetching appointment history' });
    }
};
const getUpcomingAppointments = async (req, res) => {
  try {
    const hospitalId = req.user?.hospitalId;

    if (!hospitalId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized: hospitalId missing from user.",
      });
    }

    const today = new Date();

    // Pagination params
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const { count, rows: appointments } = await Appointment.findAndCountAll({
      where: {
        hospitalId,
        appointmentDate: {
          [Op.gte]: today,
        },
      },
      order: [["appointmentDate", "ASC"], ["appointmentStartTime", "ASC"]],
      limit,
      offset,
    });

    return res.status(200).json({
      status: true,
      message: "Upcoming appointments fetched successfully.",
      data: appointments,
      pagination: {
        totalRecords: count,
        currentPage: page,
        totalPages: Math.ceil(count / limit),
        pageSize: limit,
      },
    });

  } catch (error) {
    console.error("Get Upcoming Appointments Error:", error);
    return res.status(500).json({
      status: false,
      message: "Error fetching upcoming appointments.",
    });
  }
};



const getTypeWiseAppointments = async (req, res) => {
  try {
    const hospitalId = req.user?.hospitalId;
    if (!hospitalId) {
      return res.status(400).json({
        status: false,
        message: "Hospital ID is missing from user context.",
      });
    }

    const {
      date,
      doctorId,
      status,
      appointmentType,
      patientId,
      page = 1,
      limit = 10
    } = req.query;

    const offset = (parseInt(page) - 1) * parseInt(limit);

    // Build dynamic filters
    const whereClause = {
      ...(appointmentType && { appointmentType }),
      ...(date && { appointmentDate: { [Op.eq]: date } }),
      ...(status && { status }),
      ...(doctorId && { doctorId: Number(doctorId) }),
      ...(patientId && { patientId: Number(patientId) }),
    };

    const { count, rows: appointments } = await Appointment.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: Doctor,
          where: { hospitalId },
        },
        {
          model: Patient,
        },
      ],
      offset,
      limit: parseInt(limit),
      order: [["appointmentDate", "DESC"], ["appointmentStartTime", "ASC"]],
    });

    return res.status(200).json({
      status: true,
      message: "Appointments retrieved successfully.",
      total: count,
      currentPage: parseInt(page),
      totalPages: Math.ceil(count / limit),
      data: appointments,
    });
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while fetching appointments.",
    });
  }
};



module.exports = {
    get_appointments_by_doctor,
    add_appointment,
    get_appointments_by_hospital,
    get_all_appointments,
    update_appointment,
    delete_appointment,
    available_slots,
    get_appointments,
    get_appointments_by_admin,
    get_appointments_by_patient,
    addOutsideAppointment,
    cancel_appointment,
    reschedule_appointment,
    get_appointments_by_patientId,
    get_appointment_history_for_admin,
    getUpcomingAppointments,
    getTypeWiseAppointments
}