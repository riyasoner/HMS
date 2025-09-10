const db = require('../../../config/config');
const Doctor = db.doctor;
const User = db.user;
const DoctorAvailability = db.doctor_availability;
const { createFHIRPractitioner } = require("../../services/doctorFhirserice");

const { sendEmail } = require("../../utils/mailService")
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const { Op } = require("sequelize");

const add_doctor = async (req, res) => {
    try {
        const {
            fullName, dob, gender, email, phoneNumber, address,
            specialization, medicalLicenseNo, experience, workHours,
            hospitalLocation, comments,consultationFees
        } = req.body;

        const userId = req.user.id;
        const userType = req.user.userType;

        if (userType !== "admin") {
            return res.status(403).json({
                status: false,
                message: "You do not have the authority to create a doctor."
            });
        }

        // Find the hospital ID using userId if user is admin
        const adminUser = await User.findOne({ where: { id: userId } });
        if (!adminUser || !adminUser.hospitalId) {
            return res.status(400).json({
                status: false,
                message: "Hospital ID not found for the admin user."
            });
        }

        // Check if the email already exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({
                status: false,
                message: "Email already exists. Please use a different email.",
            });
        }

        // Generate a random password
        const generatedPassword = crypto.randomBytes(6).toString("hex");
        const hashedPassword = await bcrypt.hash(generatedPassword, 10);
        let filePath;
        if (req.file) {
            filePath = `DoctorProfile/${req.file.filename}`;
        }
        // Create a new user entry for the doctor
        const newUser = await User.create({
            email,
            password: hashedPassword,
            userType: "doctor",
            gender,
            phoneNo: phoneNumber,
            profileImage: filePath,
            hospitalId: adminUser.hospitalId,
            firstName: fullName,
            dob,


        });

        // Send login credentials via email
        const emailSent = await sendEmail(
            email,
            "Doctor Account Created",
            `Dear ${fullName},

Your doctor account has been successfully created.

Login Credentials:
Email: ${email}
Password: ${generatedPassword}

Please log in and change your password immediately.

Best regards,  
Hospital Management System`
        );

        if (!emailSent) {
            console.error("Failed to send email.");
        }

        // Create a new doctor record
        const newDoctor = await Doctor.create({
            id: newUser.id,
            fullName,
            dob,
            gender,
            email,
            phoneNumber,
            address,
            specialization,
            medicalLicenseNo,
            experience,
            workHours,
            hospitalLocation,
            comments,
            userId: userId,
            createdBy: userId,
            doctorId: newUser.id,
            hospitalId: adminUser.hospitalId,
            doctorProfile: filePath,
            consultationFees

        });
        setTimeout(async () => {
            let fhirPractitionerId = null;
            try {
                fhirPractitionerId = await createFHIRPractitioner(fullName, dob, gender, email, phoneNumber, address);
            } catch (fhirError) {
                console.error("Failed to create FHIR Practitioner. Saving default FHIR ID:", fhirError.message);
            }

            // After creating FHIR Practitioner, update the Doctor table with the FHIR ID
            if (fhirPractitionerId) {
                await Doctor.update(
                    { fhirId: fhirPractitionerId },
                    { where: { id: newDoctor.id } }
                );
            }
        }, 0); // Simulating background processing
        return res.status(201).json({
            status: true,
            message: `Doctor added successfully! Login credentials have been sent to ${newDoctor.email}. The doctor’s password is ${generatedPassword}. Please save it, as it will only be shown once.`,
            data: newDoctor,
        });
    } catch (error) {
        console.error("Error adding doctor:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while adding the doctor.",
        });
    }
};


const get_all_doctors = async (req, res) => {
    try {
        const { userType, id: userId } = req.user;
        const { search } = req.query;
        const BASE_URL = `${req.protocol}://${req.get('host')}/`;

        let whereCondition = {};

        // Restrict to admin's hospital if userType is "admin"
        if (userType === "admin") {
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

            whereCondition.hospitalId = adminUser.hospitalId;
        }

        // Apply search condition if search parameter is provided
        if (search) {
            whereCondition[Op.or] = [
                { fullName: { [Op.like]: `%${search}%` } }, // Match name
                { specialization: { [Op.like]: `%${search}%` } }, // Match specialization
            ];
        }

        const doctors = await Doctor.findAll({
            where: whereCondition,
            order: [['createdAt', 'DESC']],
        });

        if (!doctors.length) {
            return res.status(404).json({
                status: false,
                message: "No doctors found.",
            });
        }

        // Modify doctorProfile to include full URL
        const doctorData = doctors.map(doctor => ({
            ...doctor.get(),
            doctorProfile: doctor.doctorProfile ? `${BASE_URL}${doctor.doctorProfile}` : null
        }));

        return res.status(200).json({
            status: true,
            message: "Doctors retrieved successfully.",
            data: doctorData,
        });
    } catch (error) {
        console.error("Error fetching doctors:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching doctors.",
        });
    }
};

const get_doctor_by_id = async (req, res) => {
    try {
        const { id } = req.params;

        const doctor = await Doctor.findOne({
            where: { id }
        });

        if (!doctor) {
            return res.status(404).json({
                status: false,
                message: 'Doctor not found.',
            });
        }

        return res.status(200).json({
            status: true,
            message: 'Doctor retrieved successfully.',
            data: doctor,
        });
    } catch (error) {
        console.error("Error fetching doctor:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while fetching the doctor.',
        });
    }
};

const get_doctor_profile = async (req, res) => {
    try {
        const id = req.user.id;
        const BASE_URL = `${req.protocol}://${req.get('host')}/`;

        const doctor = await Doctor.findOne({
            where: { id }
        });

        if (!doctor) {
            return res.status(404).json({
                status: false,
                message: 'Doctor not found.',
            });
        }

        // Append base URL to doctorProfile
        const doctorData = {
            ...doctor.get(),
            doctorProfile: doctor.doctorProfile ? `${BASE_URL}${doctor.doctorProfile}` : null
        };

        return res.status(200).json({
            status: true,
            message: 'Doctor retrieved successfully.',
            data: doctorData,
        });
    } catch (error) {
        console.error("Error fetching doctor:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while fetching the doctor.',
        });
    }
};

const update_doctor = async (req, res) => {
    try {
        const { id } = req.params;

        const doctor = await Doctor.findOne({
            where: { id }
        });

        if (!doctor) {
            return res.status(404).json({
                status: false,
                message: 'Doctor not found.',
            });
        }

        // Update doctor details directly from req.body
        await doctor.update(req.body);

        return res.status(200).json({
            status: true,
            message: 'Doctor updated successfully.',
            data: doctor,
        });
    } catch (error) {
        console.error("Error updating doctor:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while updating the doctor.',
        });
    }
};

const update_doctor_profile = async (req, res) => {
    try {
        let id;

        // Check if the user is a doctor from the token
        if (req.user && req.user.userType === "doctor") {
            id = req.user.id; // Get the doctor ID from the token
        }

        if (!id) {
            return res.status(400).json({
                status: false,
                message: "Doctor ID is required.",
            });
        }

        const doctor = await Doctor.findOne({ where: { id } });

        if (!doctor) {
            return res.status(404).json({
                status: false,
                message: "Doctor not found.",
            });
        }

        const updateData = req.body; // If you're handling only text fields
        if (req.file) {
            updateData.doctorProfile = `DoctorProfile/${req.file.filename}`; // Assuming you're storing the file path
        }

        // Update doctor details
        await doctor.update(updateData);

        return res.status(200).json({
            status: true,
            message: "Doctor updated successfully.",
            data: doctor,
        });
    } catch (error) {
        console.error("Error updating doctor:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while updating the doctor.",
        });
    }
};


const delete_doctor = async (req, res) => {
    try {
        const { id } = req.params;

        const doctor = await Doctor.findOne({
            where: { id }
        });

        if (!doctor) {
            return res.status(404).json({
                status: false,
                message: 'Doctor not found.',
            });
        }

        await doctor.destroy();

        return res.status(200).json({
            status: true,
            message: 'Doctor deleted successfully.',
        });
    } catch (error) {
        console.error("Error deleting doctor:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while deleting the doctor.',
        });
    }
};
const get_doctors_by_hospital_id = async (req, res) => {
    try {
        const { hospitalId } = req.params;

        const doctors = await Doctor.findAll({
            where: { hospitalId }
        });

        if (doctors.length === 0) {
            return res.status(404).json({
                status: false,
                message: 'No doctors found for this hospital.',
            });
        }

        return res.status(200).json({
            status: true,
            message: 'Doctors retrieved successfully.',
            data: doctors,
        });
    } catch (error) {
        console.error("Error fetching doctors:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while fetching doctors.',
        });
    }
};

const get_doctor_details_by_id = async (req, res) => {
    try {
        const { id } = req.params; // Doctor ID

        // Fetch doctor details with availability
        const doctor = await Doctor.findOne({
            where: { id },
            include: [
                {
                    model: DoctorAvailability, // Include DoctorAvailability model
                },
            ],
        });
        if (!doctor) {
            return res.status(404).json({
                status: false,
                message: "Doctor not found.",
            });
        }


        return res.status(200).json({
            status: true,
            message: "Doctor details retrieved successfully.",
            data: {
                biography: {
                    fullName: doctor.fullName,
                    dob: doctor.dob,
                    gender: doctor.gender,
                    specialization: doctor.specialization,
                    medicalLicenseNo: doctor.medicalLicenseNo,
                    experience: doctor.experience,
                    workHours: doctor.workHours,
                    hospitalLocation: doctor.hospitalLocation,
                    doctorProfile: doctor.doctorProfile,
                },
                contactInfo: {
                    email: doctor.email,
                    phoneNumber: doctor.phoneNumber,
                    address: doctor.address,
                },
                appointmentSlots: doctor.doctor_availabilities || [], // Ensure correct reference
            },
        });
    } catch (error) {
        console.error("Error fetching doctor details:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching doctor details.",
        });
    }
};

const get_doctors_by_user_type = async (req, res) => {
    try {
        const { userType, id: userId } = req.user;  // Get user type and ID from the request

        let hospitalId;

        // ✅ Check the user type and fetch the hospitalId accordingly
        if (userType === "admin") {
            const admin = await User.findOne({
                where: { id: userId },
                attributes: ["hospitalId"]
            });

            if (!admin || !admin.hospitalId) {
                return res.status(404).json({
                    status: false,
                    message: "Admin's hospital ID not found.",
                });
            }
            hospitalId = admin.hospitalId;

        } else if (userType === "doctor") {
            const doctor = await Doctor.findOne({
                where: { id: userId },
                attributes: ["hospitalId"]
            });

            if (!doctor || !doctor.hospitalId) {
                return res.status(404).json({
                    status: false,
                    message: "Doctor's hospital ID not found.",
                });
            }
            hospitalId = doctor.hospitalId;

        } else {
            return res.status(403).json({
                status: false,
                message: "Unauthorized user type.",
            });
        }

        // ✅ Fetch doctors by hospital ID
        const doctors = await Doctor.findAll({
            where: { hospitalId }
        });

        if (doctors.length === 0) {
            return res.status(404).json({
                status: false,
                message: "No doctors found for this hospital.",
            });
        }

        return res.status(200).json({
            status: true,
            message: "Doctors retrieved successfully.",
            data: doctors,
        });

    } catch (error) {
        console.error("Error fetching doctors:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching doctors.",
        });
    }
};



module.exports = {
    add_doctor,
    get_all_doctors,
    get_doctor_by_id,
    update_doctor,
    delete_doctor,
    get_doctors_by_hospital_id,
    get_doctor_details_by_id,
    get_doctor_profile,
    update_doctor_profile,
    get_doctors_by_user_type
};
