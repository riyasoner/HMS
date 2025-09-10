const db = require('../../../config/config');
const DoctorAvailability = db.doctor_availability;
const Doctor = db.doctor;
const User = db.user;
const { Op } = require("sequelize");
const moment = require("moment");


// Add Doctor Availability
// const add_availability = async (req, res) => {
//     try {
//         const {  dayOfWeek, startTime, endTime,     breakStart, breakEnd,
//          isAvailable ,slotDuration} = req.body;
//         const userId = req.user.id;
//         doctorId =userId;
//         // Check if doctor exists
//         const doctor = await Doctor.findByPk(doctorId);
//         if (!doctor) {
//             return res.status(404).json({ status: false, message: 'Doctor not found.' });
//         }

//         // Create availability record
//         const availability = await DoctorAvailability.create({
//             doctorId, dayOfWeek, startTime, endTime, isAvailable,userId,slotDuration,breakStart, breakEnd,
//         });

//         return res.status(201).json({
//             status: true,
//             message: 'Doctor availability added successfully!',
//             data: availability,
//         });
//     } catch (error) {
//         console.error("Error adding availability:", error);
//         return res.status(500).json({
//             status: false,
//             message: 'An error occurred while adding availability.',
//         });
//     }
// };
const add_availability = async (req, res) => {
    try {
        const { startTime, endTime, breakStart, breakEnd, isAvailable, slotDuration, offDays } = req.body;
        const doctorId = req.user.id;
        // Check if availability already exists
        const existingAvailability = await DoctorAvailability.findAll({ where: { doctorId } });
        if (existingAvailability.length > 0) {
            // Delete previous availability
            await DoctorAvailability.destroy({ where: { doctorId } });
        }

        // Days of the week as names
        const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

        // Filter out offDays (convert to lowercase for case-insensitive comparison)
        const availableDays = daysOfWeek.filter(day => !offDays?.map(d => d.toLowerCase()).includes(day.toLowerCase()));

        // Create availability only for non-off days
        const availabilities = availableDays.map((day) => ({
            doctorId,
            dayOfWeek: day,
            startTime,
            endTime,
            breakStart,
            breakEnd,
            isAvailable,
            slotDuration,
            offDays
        }));

        await DoctorAvailability.bulkCreate(availabilities);

        return res.status(201).json({
            status: true,
            message: 'Doctor availability updated successfully, excluding off days!',
        });

    } catch (error) {
        console.error("Error adding availability:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while adding availability.',
        });
    }
};

const set_unavailability_by_doctor = async (req, res) => {
    try {
        const { startTime, endTime, unavailability_Date, reason, doctorId: bodyDoctorId } = req.body;
        const { id: userId, userType } = req.user;

        // Determine the final doctorId based on userType
        const doctorId = userType === "doctor" ? userId : bodyDoctorId;

        if (!doctorId || !unavailability_Date || !reason) {
            return res.status(400).json({
                status: false,
                message: "All fields (doctorId, unavailability_Date, reason) are required.",
            });
        }

        const dayOfWeek = moment(unavailability_Date).format("dddd");

        // Insert the unavailability record
        await DoctorAvailability.create({
            doctorId,
            dayOfWeek,
            startTime,
            endTime,
            isAvailable: false,
            unavailability_Date,
            reason,
            type:"unavailability"
        });

        return res.status(201).json({
            status: true,
            message: "Doctor unavailability set successfully!",
        });

    } catch (error) {
        console.error("Error setting unavailability:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while setting unavailability.",
        });
    }
};


// Get Availability by Doctor ID
const get_availability_by_doctor = async (req, res) => {
    try {
        const id = req.user.id;
        const { page = 1, limit = 10 } = req.query;

        // Check if doctor exists
        const doctor = await Doctor.findOne({
            where: { id },
            attributes: ['id', 'fullName', 'specialization'],
        });

        if (!doctor) {
            return res.status(404).json({
                status: false,
                message: "Doctor not found.",
            });
        }

        // Fetch availability records for the doctor
        const availabilityRecords = await DoctorAvailability.findAll({
            where: { doctorId :id},
            order: [['createdAt', 'DESC']],
        });

        if (availabilityRecords.length === 0) {
            return res.status(404).json({
                status: false,
                message: "No availability records found for this doctor.",
            });
        }

        // Prepare availability data
        const availabilityData = availabilityRecords.map((record) => {
            const { id, dayOfWeek, startTime, endTime, isAvailable, slotDuration ,unavailability_Date,reason} = record;
            return {
                doctorId: doctor.id,
                fullName: doctor.fullName,
                specialization: doctor.specialization,
                availabilityId: id,
                dayOfWeek,
                startTime,
                endTime,
                slotDuration,
                isAvailable,
                unavailability_Date,
                reason
            };
        });

        // Paginate the results
        const paginatedData = availabilityData.slice(
            (page - 1) * limit,
            page * limit
        );

        return res.status(200).json({
            status: true,
            message: "Doctor availability retrieved successfully.",
            totalRecords: availabilityData.length,
            currentPage: parseInt(page),
            totalPages: Math.ceil(availabilityData.length / limit),
            data: paginatedData,
        });
    } catch (error) {
        console.error("Error fetching availability:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching availability.",
        });
    }
};

const get_all_doctors_availability = async (req, res) => {
    try {
        if (req.user.userType !== "admin") {
            return res.status(403).json({
                status: false,
                message: "Access denied. Only admins can access this data.",
            });
        }

        const { page = 1, limit = 10, search = "" } = req.query;

        // Find the hospital ID of the admin
        const adminHospital = await User.findOne({
            where: { id: req.user.id },
            attributes: ['hospitalId']
        });

        if (!adminHospital || !adminHospital.hospitalId) {
            return res.status(404).json({
                status: false,
                message: "Admin's hospital not found.",
            });
        }

        // Create search filter only if a search query is provided
        const searchFilter = search
            ? {
                [Op.or]: [
                    { fullName: { [Op.like]: `%${search}%` } }, // Search by name
                    { specialization: { [Op.like]: `%${search}%` } } // Search by specialization
                ]
            }
            : {}; // Empty filter if no search is provided

        // Fetch all doctors in the hospital (filtered if search exists)
        const doctors = await Doctor.findAll({
            where: {
                hospitalId: adminHospital.hospitalId,
                ...searchFilter // Apply search filter dynamically
            },
            attributes: ['id', 'fullName', 'specialization']
        });

        if (!doctors.length) {
            return res.status(404).json({
                status: false,
                message: "No doctors found in this hospital.",
            });
        }

        // Fetch availability for matching doctors
        const doctorIds = doctors.map(doc => doc.id);
        const availabilityRecords = await DoctorAvailability.findAll({
            where: { doctorId: doctorIds },
            order: [['createdAt', 'DESC']],
        });

        if (!availabilityRecords.length) {
            return res.status(404).json({
                status: false,
                message: "No availability records found for the selected doctors.",
            });
        }

        // Map doctors for quick lookup
        const doctorMap = doctors.reduce((acc, doc) => {
            acc[doc.id] = {
                fullName: doc.fullName,
                specialization: doc.specialization,
            };
            return acc;
        }, {});

        // Prepare structured response
        const availabilityData = availabilityRecords.map(record => ({
            doctorId: record.doctorId,
            fullName: doctorMap[record.doctorId]?.fullName || "Unknown",
            specialization: doctorMap[record.doctorId]?.specialization || "Unknown",
            availabilityId: record.id,
            dayOfWeek: record.dayOfWeek,
            startTime: record.startTime,
            endTime: record.endTime,
            slotDuration: record.slotDuration,
            isAvailable: record.isAvailable,
            unavailability_Date: record.unavailability_Date,
            reason: record.reason
        }));

        // Paginate results
        const paginatedData = availabilityData.slice((page - 1) * limit, page * limit);

        return res.status(200).json({
            status: true,
            message: "Doctor availabilities retrieved successfully.",
            totalRecords: availabilityData.length,
            currentPage: parseInt(page),
            totalPages: Math.ceil(availabilityData.length / limit),
            data: paginatedData,
        });

    } catch (error) {
        console.error("Error fetching availability:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching availability.",
        });
    }
};

const get_availability_by_Id = async (req, res) => {
    try {
        const { id } = req.params;

        const availability = await DoctorAvailability.findAll({
            where: { id },
        });

        if (availability.length === 0) {
            return res.status(404).json({ status: false, message: 'No availability records found.' });
        }

        return res.status(200).json({
            status: true,
            message: ' availability retrieved successfully.',
            data: availability,
        });
    } catch (error) {
        console.error("Error fetching availability:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while fetching availability.',
        });
    }
};



const get_availability_by_hospital = async (req, res) => {
    try {
        const { id: userId } = req.user;
        const { search, page = 1, limit = 10 } = req.query;

        // Get the hospital ID for the user
        const user = await User.findOne({
            where: { id: userId },
            attributes: ['hospitalId'],
        });

        if (!user || !user.hospitalId) {
            return res.status(404).json({
                status: false,
                message: "User is not associated with any hospital.",
            });
        }

        const hospitalId = user.hospitalId;

        // Build search filter (for both doctor name & specialization)
        let doctorFilter = { hospitalId };
        if (search) {
            doctorFilter[Op.or] = [
                { fullName: { [Op.like]: `%${search}%` } },
                { specialization: { [Op.like]: `%${search}%` } },
            ];
        }

        // Find doctors matching search filter
        const doctors = await Doctor.findAll({
            where: doctorFilter,
            attributes: ['id', 'fullName', 'specialization'],
        });

        if (doctors.length === 0) {
            return res.status(404).json({
                status: false,
                message: "No doctors found matching the search criteria.",
            });
        }

        // Extract doctor IDs
        const doctorIds = doctors.map((doc) => doc.id);

        // Fetch availability records for doctors in descending order
        const availabilityRecords = await DoctorAvailability.findAll({
            where: { doctorId: doctorIds },
            include: [
                {
                    model: Doctor,
                    attributes: ['id', 'fullName', 'specialization'],
                },
            ],
            order: [['createdAt', 'DESC']], // Order by latest records first
        });

        if (availabilityRecords.length === 0) {
            return res.status(404).json({
                status: false,
                message: "No availability records found for the selected doctors.",
            });
        }

        // Prepare availability data
        const availabilityData = availabilityRecords.map((record) => {
            const { id, doctorId, dayOfWeek, startTime, endTime, doctor: Doctor, isAvailable, slotDuration } = record;
            return {
                doctorId,
                fullName: Doctor.fullName,
                specialization: Doctor.specialization,
                availabilityId: id,
                dayOfWeek,
                startTime,
                endTime,
                slotDuration,
                isAvailable
            };
        });

        // Paginate the results
        const paginatedData = availabilityData.slice(
            (page - 1) * limit,
            page * limit
        );

        return res.status(200).json({
            status: true,
            message: "Doctor availability retrieved successfully.",
            totalRecords: availabilityData.length,
            currentPage: parseInt(page),
            totalPages: Math.ceil(availabilityData.length / limit),
            data: paginatedData,
        });
    } catch (error) {
        console.error("Error fetching availability:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching availability.",
        });
    }
};


// Update Doctor Availability
const update_availability = async (req, res) => {
    try {
        const { id } = req.params;

        const availability = await DoctorAvailability.findByPk(id);
        if (!availability) {
            return res.status(404).json({ status: false, message: 'Availability record not found.' });
        }

        await availability.update(req.body);

        return res.status(200).json({
            status: true,
            message: 'Doctor availability updated successfully.',
            data: availability,
        });
    } catch (error) {
        console.error("Error updating availability:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while updating availability.',
        });
    }
};

// Delete Doctor Availability
const delete_availability = async (req, res) => {
    try {
        const { id } = req.params;

        const availability = await DoctorAvailability.findByPk(id);
        if (!availability) {
            return res.status(404).json({ status: false, message: 'Availability record not found.' });
        }

        await availability.destroy();

        return res.status(200).json({
            status: true,
            message: 'Doctor availability deleted successfully.',
        });
    } catch (error) {
        console.error("Error deleting availability:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while deleting availability.',
        });
    }
};

module.exports = {
    add_availability,
    get_availability_by_doctor,
    update_availability,
    delete_availability,
    get_availability_by_hospital,
    get_availability_by_Id,
    set_unavailability_by_doctor,
    get_all_doctors_availability
};
