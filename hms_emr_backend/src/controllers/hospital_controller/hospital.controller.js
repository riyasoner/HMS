const db = require('../../../config/config');
const Hospital = db.hospital;
const { Op } = require('sequelize');
const {    createFHIROrganization} = require("../../services/fhirService")
const User = db.user;


const add_hospital = async (req, res) => {
    try {
        const {
            name,
            location,
            contactNumber,
            email,
            website,
            establishedYear,
            hospitalType,
            capacity,
            departmentCount,
            status,
            totalDoctor,
            specializations,
            city,
            state,
            postalCode,
            adminId
        } = req.body;

        // const adminId = req.user.id;
        // const userType = req.user.userType;

        // Check if user is super admin
        // if (userType !== 'super_admin') {
        //     return res.status(403).json({
        //         status: false,
        //         message: 'Not authorized to create a hospital.',
        //     });
        // }

        // Create new hospital record (initially without FHIR ID)
        const newHospital = await Hospital.create({
            name,
            location,
            contactNumber,
            email,
            website,
            establishedYear,
            hospitalType,
            capacity,
            departmentCount,
            status,
            totalDoctor,
            specializations,
            userId:adminId
        });

        // FHIR Organization Payload
        const fhirOrgPayload = {
            resourceType: "Organization",
            name: name,
            type: [{
                coding: [{
                    system: "http://terminology.hl7.org/CodeSystem/organization-type",
                    code: "prov",
                    display: "Healthcare Provider"
                }]
            }],
            telecom: [
                { system: "phone", value: contactNumber },
                { system: "email", value: email }
            ],
            address: [{
                line: [location],
                city: city || "Unknown",
                state: state || "Unknown",
                postalCode: postalCode || "000000",
                // country: "India"
            }]
        };

        try {
            const fhirOrg = await createFHIROrganization( fhirOrgPayload);
            console.log("FHIR organization created with ID:", fhirOrg.id);

            // Update hospital with FHIR organization ID
            await newHospital.update({ fhirOrganizationId: fhirOrg.id });

        } catch (err) {
            console.warn("FHIR organization creation failed:", err.message || err);
        }

        return res.status(201).json({
            status: true,
            message: 'Hospital added successfully!',
            data: newHospital,
        });

    } catch (error) {
        console.error("Error adding hospital:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while adding the hospital.',
        });
    }
};


const get_all_hospitals = async (req, res) => {
    try {
        const { search } = req.query; 

        let whereCondition = {};

        if (search) {
            whereCondition = {
                [Op.or]: [
                    { name: { [Op.like]: `%${search}%` } },
                    { location: { [Op.like]: `%${search}%` } },
                    { contactNumber: { [Op.like]: `%${search}%` } },
                    { email: { [Op.like]: `%${search}%` } },
                    { website: { [Op.like]: `%${search}%` } },
                    { establishedYear: { [Op.like]: `%${search}%` } },
                    { hospitalType: { [Op.like]: `%${search}%` } },
                    { capacity: { [Op.like]: `%${search}%` } },
                    { departmentCount: { [Op.like]: `%${search}%` } },
                    { status: { [Op.like]: `%${search}%` } },
                    { totalDoctor: { [Op.like]: `%${search}%` } },
                    { specializations: { [Op.like]: `%${search}%` } }
                ]
            };
        }

        const hospitals = await Hospital.findAll({ where: whereCondition });

        if (hospitals.length === 0) {
            return res.status(404).json({
                status: false,
                message: 'No hospitals found.',
            });
        }

        return res.status(200).json({
            status: true,
            message: 'Hospitals retrieved successfully.',
            data: hospitals,
        });
    } catch (error) {
        console.error("Error fetching hospitals:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while fetching hospitals.',
        });
    }
};

const get_hospital_by_id = async (req, res) => {
    try {
        const { id } = req.params;

        const hospital = await Hospital.findOne({
            where: { id }
        });

        if (!hospital) {
            return res.status(404).json({
                status: false,
                message: 'Hospital not found.',
            });
        }

        return res.status(200).json({
            status: true,
            message: 'Hospital retrieved successfully.',
            data: hospital,
        });
    } catch (error) {
        console.error("Error fetching hospital:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while fetching the hospital.',
        });
    }
};

const update_hospital = async (req, res) => {
    try {
        const { id } = req.params;

        const hospital = await Hospital.findOne({
            where: { id }
        });

        if (!hospital) {
            return res.status(404).json({
                status: false,
                message: 'Hospital not found.',
            });
        }

        await hospital.update(req.body);

        return res.status(200).json({
            status: true,
            message: 'Hospital updated successfully.',
            data: hospital,
        });
    } catch (error) {
        console.error("Error updating hospital:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while updating the hospital.',
        });
    }
};

const delete_hospital = async (req, res) => {
    try {
        const { id } = req.params;

        const hospital = await Hospital.findOne({
            where: { id }
        });

        if (!hospital) {
            return res.status(404).json({
                status: false,
                message: 'Hospital not found.',
            });
        }

        await hospital.destroy();

        return res.status(200).json({
            status: true,
            message: 'Hospital deleted successfully.',
        });
    } catch (error) {
        console.error("Error deleting hospital:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while deleting the hospital.',
        });
    }
};

const get_hospital_by_userId = async (req, res) => {
    try {
        const userId  = req.user.id;

        // Step 1: Find user with hospitalId
        const user = await User.findOne({
            where: { id: userId },
            attributes: ['hospitalId']
        });

        if (!user || !user.hospitalId) {
            return res.status(404).json({
                status: false,
                message: 'User not found or hospitalId is missing.'
            });
        }

        // Step 2: Find hospital by hospitalId
        const hospital = await Hospital.findOne({
            where: { id: user.hospitalId }
        });

        if (!hospital) {
            return res.status(404).json({
                status: false,
                message: 'Hospital not found.'
            });
        }

        return res.status(200).json({
            status: true,
            message: 'Hospital fetched successfully.',
            data: hospital
        });

    } catch (error) {
        console.error("Error fetching hospital by userId:", error);
        return res.status(500).json({
            status: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};


module.exports = {
    add_hospital,
    get_all_hospitals,
    get_hospital_by_id,
    update_hospital,
    delete_hospital,
    get_hospital_by_userId
};
