const { Op } = require("sequelize");

const db = require("../../../config/config")
const Referral = db.referral;
const Patient = db.patient;
const Doctor = db.doctor;
const User = db.user;

exports.create_referral = async (req, res) => {
    try {
        const {
            patientId,
            referredToDoctorId,
            externalProvider,
            reason,
            status,
            referralDate,
            referringDoctorId: bodyReferringDoctorId  // ✅ Get referring doctor ID from req.body
        } = req.body;

        const { userType, id: userId } = req.user;

        let referringDoctorId = null;
        let hospitalId = null;

        if (userType === "doctor") {
            // ✅ If doctor, use their ID as referring doctor
            const doctor = await Doctor.findOne({ where: { id: userId } });
            if (!doctor) {
                return res.status(404).json({ status: false, message: "Doctor not found." });
            }
            referringDoctorId = doctor.id;
            hospitalId = doctor.hospitalId;

        } else if (userType === "admin") {
            // ✅ If admin, use the referringDoctorId from req.body
            const admin = await User.findOne({ where: { id: userId } });
            if (!admin) {
                return res.status(404).json({ status: false, message: "Admin not found." });
            }
            hospitalId = admin.hospitalId;

            // ✅ Use referringDoctorId from req.body
            referringDoctorId = bodyReferringDoctorId || null;

            // ✅ Check if the referring doctor exists (optional validation)
            if (referringDoctorId) {
                const doctorExists = await Doctor.findOne({ where: { id: referringDoctorId } });
                if (!doctorExists) {
                    return res.status(404).json({ status: false, message: "Referring doctor not found." });
                }
            }
        }

        // ✅ Create the referral
        const newReferral = await Referral.create({
            patientId,
            referringDoctorId,
            referredToDoctorId,
            externalProvider,
            reason,
            status,
            referralDate,
            hospitalId
        });

        res.status(201).json({
            status: true,
            data: newReferral,
            message: "Referral created successfully!"
        });

    } catch (error) {
        console.error('Error creating referral:', error);
        res.status(500).json({
            status: false,
            message: "Failed to create referral."
        });
    }
};


exports.getAllReferrals = async (req, res) => {
    try {
        const { userType, id: userId } = req.user;

        if (userType !== "admin") {
            return res.status(403).json({ status: false, message: "Unauthorized access." });
        }

        let { page = 1, limit = 10 } = req.query;
        page = parseInt(page);
        limit = parseInt(limit);

        if (isNaN(page) || page < 1) page = 1;
        if (isNaN(limit) || limit < 1) limit = 10;

        const offset = (page - 1) * limit;

        // Fetch admin's hospital ID
        const admin = await User.findOne({ where: { id: userId } });
        if (!admin) {
            return res.status(404).json({ status: false, message: "Admin not found." });
        }

        // Filter referrals by hospital ID
        const { rows: referrals, count: totalItems } = await Referral.findAndCountAll({
            where: { hospitalId: admin.hospitalId },
            include: [
                { model: Patient, attributes: ['fullName'] },
                { model: Doctor, as: 'referringDoctor', attributes: ['fullName', 'specialization'] },   // Referring doctor
                { model: Doctor, as: 'referredToDoctor', attributes: ['fullName', 'specialization'] }   // Referred doctor
            ],
            order: [['id', 'DESC']],
            limit,
            offset
        });

        const totalPages = Math.ceil(totalItems / limit);

        res.status(200).json({
            status: true,
            data: referrals,
            pagination: {
                currentPage: page,
                totalPages,
                totalItems,
                limit
            },
            message: "Referrals fetched successfully!"
        });

    } catch (error) {
        console.error('Error fetching referrals:', error);
        res.status(500).json({
            status: false,
            message: "Failed to fetch referrals."
        });
    }
};

exports.getReferredPatientsByDoctor = async (req, res) => {
    try {
        const { id: userId, userType } = req.user;

        let { page = 1, limit = 5 } = req.query;
        page = parseInt(page);
        limit = parseInt(limit);

        if (isNaN(page) || page < 1) page = 1;
        if (isNaN(limit) || limit < 1) limit = 10;

        const offset = (page - 1) * limit;

        let whereCondition = {};

        if (userType === "doctor") {
            // ✅ Fetch records referred to this doctor
            const doctor = await Doctor.findOne({ where: { id: userId } });

            if (!doctor) {
                return res.status(404).json({
                    status: false,
                    message: "Doctor not found."
                });
            }

            whereCondition = { referredToDoctorId: doctor.id };

        } else if (userType === "patient") {
            // ✅ Fetch all referrals involving the patient (both referring and referred)
            whereCondition = {
                patientId: userId
            };

        } else {
            return res.status(403).json({
                status: false,
                message: "Access denied. Only doctors and patients can view referrals."
            });
        }

        const { rows: referrals, count: totalItems } = await Referral.findAndCountAll({
            where: whereCondition,
            include: [
                { 
                    model: Patient, 
                    attributes: ['id', 'fullName'] 
                },
                { 
                    model: Doctor, 
                    as: "referringDoctor",
                    attributes: ['id', 'fullName', 'specialization'], 
                },
                { 
                    model: Doctor, 
                    as: "referredToDoctor",
                    attributes: ['id', 'fullName', 'specialization'], 
                }
            ],
            order: [['id', 'DESC']],
            limit,
            offset
        });

        const totalPages = Math.ceil(totalItems / limit);

        res.status(200).json({
            status: true,
            data: referrals,
            pagination: {
                currentPage: page,
                totalPages,
                totalItems,
                limit
            },
            message: "Referred patients fetched successfully!"
        });

    } catch (error) {
        console.error('Error fetching referred patients:', error);
        res.status(500).json({
            status: false,
            message: "Failed to fetch referred patients."
        });
    }
};
exports.getPatientsReferredByLoggedInDoctor = async (req, res) => {
    try {
        const { id: userId, userType } = req.user;

        let { page = 1, limit = 5 } = req.query;
        page = parseInt(page);
        limit = parseInt(limit);

        if (isNaN(page) || page < 1) page = 1;
        if (isNaN(limit) || limit < 1) limit = 10;

        const offset = (page - 1) * limit;

        if (userType !== "doctor") {
            return res.status(403).json({
                status: false,
                message: "Access denied. Only doctors can view their referred patients."
            });
        }

        // ✅ Fetch the logged-in doctor's ID
        const doctor = await Doctor.findOne({ where: { id: userId } });

        if (!doctor) {
            return res.status(404).json({
                status: false,
                message: "Doctor not found."
            });
        }

        // ✅ Fetch patients referred by the logged-in doctor
        const { rows: referrals, count: totalItems } = await Referral.findAndCountAll({
            where: { referringDoctorId: doctor.id },   // ✅ Filter by referringDoctorId
            include: [
                { 
                    model: Patient, 
                    attributes: ['id', 'fullName', 'dob', 'gender' , 'age'] 
                },
                { 
                    model: Doctor, 
                    as: "referredToDoctor"  ,

                    attributes: ['fullName', 'specialization']
                }
            ],
            order: [['id', 'DESC']],
            limit,
            offset
        });

        const totalPages = Math.ceil(totalItems / limit);

        res.status(200).json({
            status: true,
            data: referrals,
            pagination: {
                currentPage: page,
                totalPages,
                totalItems,
                limit
            },
            message: "Patients referred by the logged-in doctor fetched successfully!"
        });

    } catch (error) {
        console.error('Error fetching patients referred by doctor:', error);
        res.status(500).json({
            status: false,
            message: "Failed to fetch referred patients."
        });
    }
};

exports.updateReferralStatus = async (req, res) => {
    try {
        const { id } = req.params;              
        const { status } = req.body;            
        const { userType } = req.user;          
        if (userType !== "doctor" && userType !== "admin") {
            return res.status(403).json({
                status: false,
                message: "Access denied. Only doctors or admins can update referrals."
            });
        }

        const referral = await Referral.findByPk(id);

        if (!referral) {
            return res.status(404).json({
                status: false,
                message: "Referral not found."
            });
        }

        // ✅ Update status
        referral.status = status;
        await referral.save();

        res.status(200).json({
            status: true,
            message: `Referral status updated to ${status}`,
            data: referral
        });

    } catch (error) {
        console.error("Error updating referral status:", error);
        res.status(500).json({
            status: false,
            message: "Failed to update referral status."
        });
    }
};


exports.getReferralsByPatientId = async (req, res) => {
    try {
        const { userType, id: userId } = req.user;
        let { patientId } = req.query;

        // ✅ If the user is a patient, use their own ID
        if (userType === "patient") {
            patientId = userId;
        }

        if (!patientId) {
            return res.status(400).json({
                status: false,
                message: "Patient ID is required."
            });
        }

        // ✅ Fetch all referrals by patient ID with both doctor details
        const referrals = await Referral.findAll({
            where: { patientId },
            include: [
                {
                    model: Doctor,    // Referring doctor
                    attributes: ["id", "fullName", "specialization"],
                    as: "referringDoctor"  // Add alias
                },
                {
                    model: Doctor,    // Referred-to doctor
                    attributes: ["id", "fullName", "specialization"],
                    as: "referredToDoctor"  // Add alias
                }
            ],
            order: [["createdAt", "DESC"]]
        });

        if (referrals.length === 0) {
            return res.status(404).json({
                status: false,
                message: "No referrals found for this patient."
            });
        }

        res.status(200).json({
            status: true,
            data: referrals,
            message: "Referrals fetched successfully!"
        });

    } catch (error) {
        console.error("Error fetching referrals by patient ID:", error);
        res.status(500).json({
            status: false,
            message: "Failed to fetch referrals."
        });
    }
};
