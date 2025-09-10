const db = require("../../../config/config");
const TelemedicineAppointment = db.telemedicineAppointment;
const Doctor = db.doctor;
const Patient = db.patient;
const { Op } = require("sequelize");
const moment = require("moment");
const Appointment = db.appointment;
const User = db.user;

const bookAppointment = async (req, res) => {
    const userId = req.user.id;
    try {
        const {
            doctorId,
            appointmentDate,
            startTime,
            endTime,
            consultationType,
            status,
            reasonForVisit
        } = req.body;

        // ✅ Validate input
        if (!doctorId || !appointmentDate || !startTime || !endTime) {
            return res.status(400).json({
                status: false,
                message: "Doctor ID, appointment date, start time, and end time are required.",
            });
        }

        // ✅ Fetch the hospitalId from Doctor table using doctorId
        const doctor = await Doctor.findOne({
            where: { id: doctorId },
            attributes: ['hospitalId'] // Only retrieve the hospitalId
        });

        if (!doctor || !doctor.hospitalId) {
            return res.status(400).json({
                status: false,
                message: "Hospital ID could not be found for the selected doctor.",
            });
        }

        const hospitalId = doctor.hospitalId;

        // ✅ Check for conflicting appointments in **Appointment Table**
        const existingGeneralAppointment = await Appointment.findOne({
            where: {
                doctorId,
                appointmentDate,
                [Op.or]: [
                    { 
                        appointmentStartTime: { [Op.between]: [startTime, endTime] }
                    },
                    { 
                        appointmentEndTime: { [Op.between]: [startTime, endTime] }
                    },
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

        // ✅ Check for conflicting appointments in **TelemedicineAppointment Table**
        const existingTeleAppointment = await TelemedicineAppointment.findOne({
            where: {
                doctorId,
                appointmentDate,
                [Op.or]: [
                    { 
                        startTime: { [Op.between]: [startTime, endTime] }
                    },
                    { 
                        endTime: { [Op.between]: [startTime, endTime] }
                    },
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

        // ✅ Proceed with booking if **no conflicts** found
        const newAppointment = await TelemedicineAppointment.create({
            doctorId,
            appointmentDate,
            startTime,
            endTime,
            consultationType,
            status,
            reasonForVisit,
            patientId: userId,
            hospitalId // Store the hospitalId retrieved from Doctor table
        });

        res.status(201).json({
            status: true,
            message: "Telemedicine appointment booked successfully",
            data: newAppointment
        });

    } catch (error) {
        console.error("Error booking appointment:", error);
        res.status(500).json({
            status: false,
            message: "Failed to book appointment",
            error: error.message
        });
    }
};

const getTeleAppointmentsByPatient = async (req, res) => {
    try {
        let { patientId, page, limit, search = "" } = req.query;

        // ✅ If `patientId` is not provided in query, use logged-in patient's ID
        if (!patientId) {
            patientId = req.user.id;  
        }

        page = page ? parseInt(page) : null;
        limit = limit ? parseInt(limit) : null;

        const whereClause = { patientId };  

        if (search) {
            whereClause.reasonForVisit = { [Op.like]: `%${search}%` };
        }

        let appointments, totalRecords;

        if (page && limit) {
            const offset = (page - 1) * limit;

            const { rows, count } = await TelemedicineAppointment.findAndCountAll({
                where: whereClause,
                include: [
                    {
                        model: Doctor,   
                        attributes: ['fullName']
                    }
                ],
                offset,
                limit,
                order: [['appointmentDate', 'DESC']]
            });

            appointments = rows;
            totalRecords = count;
        } else {
            appointments = await TelemedicineAppointment.findAll({
                where: whereClause,
                include: [
                    {
                        model: Doctor,  
                        as: 'doctor',
                        attributes: ['fullName']
                    }
                ],
                order: [['appointmentDate', 'DESC']]
            });

            totalRecords = appointments.length;
        }

        res.status(200).json({
            status: true,
            message: "Appointments retrieved successfully",
            totalRecords,
            totalPages: page && limit ? Math.ceil(totalRecords / limit) : 1,
            currentPage: page || 1,
            data: appointments
        });

    } catch (error) {
        console.error("Error fetching appointments:", error);
        res.status(500).json({
            status: false,
            message: "Failed to retrieve appointments",
            error: error.message
        });
    }
};
const getTeleAppointmentsByDoctor = async (req, res) => {
    try {
        let doctorId = req.user.id; // Default to logged-in doctor ID
        let { id, page, limit, search = "" } = req.query;

        // If 'id' is provided in the query, override doctorId
        if (id) {
            doctorId = id;
        }

        page = page ? parseInt(page) : null;
        limit = limit ? parseInt(limit) : null;

        const whereClause = { doctorId };  

        if (search) {
            whereClause.reasonForVisit = { [Op.like]: `%${search}%` };
        }

        let appointments, totalRecords;

        if (page && limit) {
            const offset = (page - 1) * limit;

            const { rows, count } = await TelemedicineAppointment.findAndCountAll({
                where: whereClause,
                include: [
                    {
                        model: Patient,   
                        attributes: ['fullName', 'id']
                    }
                ],
                offset,
                limit,
                order: [['appointmentDate', 'DESC']]
            });

            appointments = rows;
            totalRecords = count;
        } else {
            appointments = await TelemedicineAppointment.findAll({
                where: whereClause,
                include: [
                    {
                        model: Patient,   
                        attributes: ['fullName','id']
                    }
                ],
                order: [['appointmentDate', 'DESC']]
            });

            totalRecords = appointments.length;
        }

        res.status(200).json({
            status: true,
            message: "Appointments retrieved successfully",
            totalRecords,
            totalPages: page && limit ? Math.ceil(totalRecords / limit) : 1,
            currentPage: page || 1,
            data: appointments
        });

    } catch (error) {
        console.error("Error fetching appointments by doctor:", error);
        res.status(500).json({
            status: false,
            message: "Failed to retrieve appointments",
            error: error.message
        });
    }
};

// ✅ Get Appointment by ID
const getAppointmentById = async (req, res) => {
    try {
        const { id } = req.params;
        const appointment = await TelemedicineAppointment.findByPk(id);

        if (!appointment) {
            return res.status(404).json({
                status: false,
                message: "Appointment not found"
            });
        }

        res.status(200).json({
            status: true,
            message: "Appointment retrieved successfully",
            data: appointment
        });

    } catch (error) {
        console.error("Error fetching appointment:", error);
        res.status(500).json({
            status: false,
            message: "Failed to retrieve appointment",
            error: error.message
        });
    }
};

// ✅ Update Appointment
const updateAppointment = async (req, res) => {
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

        const appointment = await TelemedicineAppointment.findByPk(id);

        if (!appointment) {
            return res.status(404).json({
                status: false,
                message: "Appointment not found"
            });
        }

        await appointment.update({
            doctorId,
            appointmentDate,
            startTime,
            endTime,
            consultationType,
            status,
            reasonForVisit
        });

        res.status(200).json({
            status: true,
            message: "Appointment updated successfully",
            data: appointment
        });

    } catch (error) {
        console.error("Error updating appointment:", error);
        res.status(500).json({
            status: false,
            message: "Failed to update appointment",
            error: error.message
        });
    }
};
const updateAppointmentStatus = async (req, res) => {
    try {
        const { id } = req.params;               // ✅ Appointment ID from URL params
        const { status } = req.body;              // ✅ New status from request body

        // ✅ Validate status field
        if (!status) {
            return res.status(400).json({
                status: false,
                message: "Status is required"
            });
        }

        const appointment = await TelemedicineAppointment.findByPk(id);

        if (!appointment) {
            return res.status(404).json({
                status: false,
                message: "Appointment not found"
            });
        }

        // ✅ Update only the status field
        await appointment.update({ status });

        res.status(200).json({
            status: true,
            message: "Appointment status updated successfully",
            data: { id, status }
        });

    } catch (error) {
        console.error("Error updating status:", error);
        res.status(500).json({
            status: false,
            message: "Failed to update appointment status",
            error: error.message
        });
    }
};

// ✅ Delete Appointment
const deleteAppointment = async (req, res) => {
    try {
        const { id } = req.params;
        const appointment = await TelemedicineAppointment.findByPk(id);

        if (!appointment) {
            return res.status(404).json({
                status: false,
                message: "Appointment not found"
            });
        }

        await appointment.destroy();

        res.status(200).json({
            status: true,
            message: "Appointment deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting appointment:", error);
        res.status(500).json({
            status: false,
            message: "Failed to delete appointment",
            error: error.message
        });
    }
};

const getTeleAppointmentsForCalendar = async (req, res) => {
    try {
        let { filterType, year, month, day } = req.query;
        const userId = req.user.id;
        const userType = req.user.userType; 

        if (!filterType || !["daily", "weekly", "monthly"].includes(filterType)) {
            return res.status(400).json({
                status: false,
                message: "Invalid filterType. Must be 'daily', 'weekly', or 'monthly'."
            });
        }

        // Ensure month is always two digits (e.g., '03' instead of '3')
        month = month.toString().padStart(2, "0");

        let whereClause = {};

        if (filterType === "daily" && year && month && day) {
            const startOfDay = moment.utc(`${year}-${month}-${day}T00:00:00.000Z`).toDate();
            const endOfDay = moment.utc(`${year}-${month}-${day}T23:59:59.999Z`).toDate();

            whereClause.appointmentDate = {
                [Op.between]: [startOfDay, endOfDay]
            };
        } 
        else if (filterType === "weekly" && year && month && day) {
            const startOfWeek = moment.utc(`${year}-${month}-${day}`).startOf('isoWeek').toDate();
            const endOfWeek = moment.utc(`${year}-${month}-${day}`).endOf('isoWeek').toDate();

            whereClause.appointmentDate = {
                [Op.between]: [startOfWeek, endOfWeek]
            };
        } 
        else if (filterType === "monthly" && year && month) {
            const startOfMonth = moment.utc(`${year}-${month}-01`).startOf('month').toDate();
            const endOfMonth = moment.utc(`${year}-${month}-01`).endOf('month').toDate();

            whereClause.appointmentDate = {
                [Op.between]: [startOfMonth, endOfMonth]
            };
        }

        if (userType === "doctor") {
            whereClause.doctorId = userId;
        } else if (userType === "patient") {
            whereClause.patientId = userId;
        }

        // Debugging: Check if query is correct

        const appointments = await TelemedicineAppointment.findAll({
            where: whereClause,
            include: [
                {
                    model: Doctor,
                    attributes: ['fullName', 'id']
                },
                {
                    model: Patient,
                    attributes: ['fullName', 'id']
                }
            ],
            order: [['appointmentDate', 'ASC']]
        });

        res.status(200).json({
            status: true,
            message: "Appointments retrieved successfully",
            totalRecords: appointments.length,
            data: appointments
        });
    } catch (error) {
        console.error("Error fetching appointments for calendar:", error);
        res.status(500).json({
            status: false,
            message: "Failed to retrieve appointments",
            error: error.message
        });
    }
};
const getTeleAppointmentsForAdminCalendar = async (req, res) => {
    try {
        let { filterType, year, month, day } = req.query;
        const userId = req.user.id;  // Admin's user ID
        const userType = req.user.userType;  // Admin's userType
        // Ensure only admins can access this API
        if (userType !== "admin") {
            return res.status(403).json({
                status: false,
                message: "Access forbidden: Only admins can fetch all appointments."
            });
        }

        // Validate filterType parameter
        if (!filterType || !["daily", "weekly", "monthly"].includes(filterType)) {
            return res.status(400).json({
                status: false,
                message: "Invalid filterType. Must be 'daily', 'weekly', or 'monthly'."
            });
        }

        // Ensure month is always two digits (e.g., '03' instead of '3')
        month = month.toString().padStart(2, "0");

        // Fetch the hospitalId of the admin (user) from the User table
        const adminUser = await User.findOne({
            where: { id: userId },
            attributes: ['hospitalId']  // Fetch the hospitalId for the admin
        });

        if (!adminUser || !adminUser.hospitalId) {
            return res.status(400).json({
                status: false,
                message: "Hospital ID could not be found for the admin."
            });
        }

        const hospitalId = adminUser.hospitalId;

        let whereClause = {
            hospitalId  // Filter by hospitalId
        };

        // Apply date filters based on filterType
        if (filterType === "daily" && year && month && day) {
            const startOfDay = moment.utc(`${year}-${month}-${day}T00:00:00.000Z`).toDate();
            const endOfDay = moment.utc(`${year}-${month}-${day}T23:59:59.999Z`).toDate();

            whereClause.appointmentDate = {
                [Op.between]: [startOfDay, endOfDay]
            };
        } 
        else if (filterType === "weekly" && year && month && day) {
            const startOfWeek = moment.utc(`${year}-${month}-${day}`).startOf('isoWeek').toDate();
            const endOfWeek = moment.utc(`${year}-${month}-${day}`).endOf('isoWeek').toDate();

            whereClause.appointmentDate = {
                [Op.between]: [startOfWeek, endOfWeek]
            };
        } 
        else if (filterType === "monthly" && year && month) {
            const startOfMonth = moment.utc(`${year}-${month}-01`).startOf('month').toDate();
            const endOfMonth = moment.utc(`${year}-${month}-01`).endOf('month').toDate();

            whereClause.appointmentDate = {
                [Op.between]: [startOfMonth, endOfMonth]
            };
        }

        // Fetch appointments for the admin's hospital
        const appointments = await TelemedicineAppointment.findAll({
            where: whereClause,
            include: [
                {
                    model: Doctor,
                    attributes: ['fullName', 'id']
                },
                {
                    model: Patient,
                    attributes: ['fullName', 'id']
                }
            ],
            order: [['appointmentDate', 'ASC']]
        });

        res.status(200).json({
            status: true,
            message: "Appointments retrieved successfully",
            totalRecords: appointments.length,
            data: appointments
        });
    } catch (error) {
        console.error("Error fetching appointments for admin calendar:", error);
        res.status(500).json({
            status: false,
            message: "Failed to retrieve appointments",
            error: error.message
        });
    }
};

const rescheduleAppointment = async (req, res) => {
    try {
        const { id } = req.params;
        const { appointmentDate, startTime, endTime } = req.body;

        // ✅ Validate input
        if (!appointmentDate || !startTime || !endTime) {
            return res.status(400).json({
                status: false,
                message: "Appointment date, start time, and end time are required",
            });
        }

        const appointment = await TelemedicineAppointment.findByPk(id);

        if (!appointment) {
            return res.status(404).json({
                status: false,
                message: "Appointment not found",
            });
        }

        // ✅ Check for conflicts (fully overlapping or partially overlapping)
        const conflict = await TelemedicineAppointment.findOne({
            where: {
                appointmentDate,  // Same date
                doctorId: appointment.doctorId,  // Same doctor
                id: { [Op.ne]: id },  // Exclude the current appointment
                [Op.or]: [
                    { 
                        startTime: { [Op.between]: [startTime, endTime] }  // New start time falls in existing appointment
                    },
                    { 
                        endTime: { [Op.between]: [startTime, endTime] }  // New end time falls in existing appointment
                    },
                    { 
                        startTime: { [Op.lte]: startTime }, 
                        endTime: { [Op.gte]: endTime }  // Existing appointment fully covers the new one
                    }
                ]
            },
        });

        if (conflict) {
            return res.status(409).json({
                status: false,
                message: "Time slot conflict: Another appointment is already scheduled during this time.",
            });
        }

        // ✅ Update the scheduling details
        await appointment.update({ appointmentDate, startTime, endTime });

        res.status(200).json({
            status: true,
            message: "Appointment rescheduled successfully",
            data: { id, appointmentDate, startTime, endTime },
        });

    } catch (error) {
        console.error("Error rescheduling appointment:", error);
        res.status(500).json({
            status: false,
            message: "Failed to reschedule appointment",
            error: error.message,
        });
    }
};
module.exports = {
    bookAppointment,
    getTeleAppointmentsByPatient,
    getAppointmentById,
    updateAppointment,
    deleteAppointment,
    getTeleAppointmentsByDoctor,
    updateAppointmentStatus,
    getTeleAppointmentsForCalendar,
    rescheduleAppointment,
    getTeleAppointmentsForAdminCalendar
};
