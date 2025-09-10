const db = require("../../../config/config");

const Prescription = db.prescription;
const Patient = db.patient;
const Doctor = db.doctor;
const { Op } = require("sequelize");
const { createFhirMedicationRequest } = require("../../services/medicationRequestFhirService")
// Add Prescription
const add_prescription = async (req, res) => {
    try {
        const { patientId, medication, prescriptionDate, notes, status,medicationList } = req.body;
        const userId = req.user.id;
        const userType = req.user.userType; // Assuming userType is available in req.user
        const hospitalId = req.user.hospitalId;
        if (userType !== "doctor") {
            return res.status(403).json({
                status: false,
                message: "Only doctors can add prescriptions.",
            });
        }

        const newPrescription = await Prescription.create({
            patientId,
            doctorId: userId, // Assigning doctorId as the logged-in doctor's ID
            medication,
            prescriptionDate,
            notes,
            status,
            userId,
            hospitalId,
            medicationList
        });
        createFhirMedicationRequest({
            ...newPrescription.dataValues,
            medicineName: medication,
            date: prescriptionDate,
            instructions: notes // Map appropriately if needed
        });

        return res.status(201).json({
            status: true,
            message: "Prescription added successfully!",
            data: newPrescription,
        });
    } catch (error) {
        console.error("Error adding prescription:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while adding the prescription.",
        });
    }
};

// Get All Prescriptions

const get_all_prescriptions = async (req, res) => {
  try {
    const hospitalId = req.user.hospitalId;
    if (!hospitalId) {
      return res.status(400).json({
        status: false,
        message: "Hospital ID not found in logged-in user data.",
      });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const offset = (page - 1) * limit;

    const { count, rows: prescriptions } = await Prescription.findAndCountAll({
      include: [
        {
          model: Patient,
          attributes: ['id', 'fullName'],
          where: search ? {
            fullName: {
              [Op.like]: `%${search}%`
            }
          } : undefined,
          required: false,
        },
        {
          model: Doctor,
          attributes: ['id', 'fullName', 'hospitalId'],
          where: {
            hospitalId,
            ...(search && {
              fullName: {
                [Op.like]: `%${search}%`
              }
            })
          }
        }
      ],
      offset,
      limit,
      distinct: true,
      order: [['createdAt', 'DESC']],
    });

    return res.status(200).json({
      status: true,
      message: "Prescriptions retrieved successfully for your hospital.",
      data: prescriptions,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching prescriptions:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while fetching prescriptions.",
    });
  }
};


// Get Prescription by ID
const get_prescription_by_id = async (req, res) => {
    try {
        const { id } = req.params;

        const prescription = await Prescription.findOne({
            where: { id },
            include: [
                { model: Patient, attributes: ['id', 'name'] },
                { model: Doctor, attributes: ['id', 'name'] }
            ]
        });

        if (!prescription) {
            return res.status(404).json({
                status: false,
                message: 'Prescription not found.',
            });
        }

        return res.status(200).json({
            status: true,
            message: 'Prescription retrieved successfully.',
            data: prescription,
        });
    } catch (error) {
        console.error("Error fetching prescription:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while fetching the prescription.',
        });
    }
};

const get_prescriptions_by_doctor = async (req, res) => {
    try {
        const doctorId = req.user.id; // Assuming doctor is authenticated

        const prescriptions = await Prescription.findAll({
            where: { doctorId },
            include: [
                {
                    model: Patient,
                    attributes: ["id", "fullName", "dob", "gender", "contact"],
                }
            ],
            order: [["prescriptionDate", "DESC"]], // Latest prescriptions first
        });

        if (prescriptions.length === 0) {
            return res.status(404).json({
                status: false,
                message: "No prescriptions found for this doctor.",
            });
        }

        return res.status(200).json({
            status: true,
            message: "Prescriptions retrieved successfully.",
            data: prescriptions,
        });
    } catch (error) {
        console.error("Error fetching prescriptions:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching prescriptions.",
        });
    }
};

const get_prescriptions_by_patient = async (req, res) => {
    try {
        const patientId = req.user.id;

        const prescriptions = await Prescription.findAll({
            where: { patientId },
            include: [
                {
                    model: Doctor,
                    attributes: ["id", "fullName", "specialization"],
                }
            ],
            order: [["prescriptionDate", "DESC"]], // Latest prescriptions first
        });

        if (prescriptions.length === 0) {
            return res.status(404).json({
                status: false,
                message: "No prescriptions found for this patient.",
            });
        }

        return res.status(200).json({
            status: true,
            message: "Prescriptions retrieved successfully.",
            data: prescriptions,
        });
    } catch (error) {
        console.error("Error fetching prescriptions:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching prescriptions.",
        });
    }
};

const get_prescriptions_by_patientId = async (req, res) => {
    try {
        const { userType, id: userId } = req.user;   // ✅ Extract userType and userId
        let { patientId } = req.query;

        // ✅ If user is a patient, use their own ID
        if (userType === "patient") {
            patientId = userId;
        }

        if (!patientId) {
            return res.status(400).json({
                status: false,
                message: "Patient ID is required."
            });
        }

        const prescriptions = await Prescription.findAll({
            where: { patientId },
            include: [
                {
                    model: Doctor,
                    attributes: ["id", "fullName", "specialization"],
                }
            ],
            order: [["prescriptionDate", "DESC"]], // Latest prescriptions first
        });

        if (prescriptions.length === 0) {
            return res.status(404).json({
                status: false,
                message: "No prescriptions found for this patient.",
            });
        }

        return res.status(200).json({
            status: true,
            message: "Prescriptions retrieved successfully.",
            data: prescriptions,
        });

    } catch (error) {
        console.error("Error fetching prescriptions:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching prescriptions.",
        });
    }
};

// Update Prescription
const update_prescription = async (req, res) => {
    try {
        const { id } = req.params;
        const { medication, prescriptionDate, notes, status } = req.body;

        const updatedPrescription = await Prescription.update(
            { medication, prescriptionDate, notes, status },
            { where: { id } }
        );

        if (updatedPrescription[0] === 0) {
            return res.status(404).json({
                status: false,
                message: 'Prescription not found or no changes made.',
            });
        }

        return res.status(200).json({
            status: true,
            message: 'Prescription updated successfully.',
        });
    } catch (error) {
        console.error("Error updating prescription:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while updating the prescription.',
        });
    }
};

// Delete Prescription
const delete_prescription = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedPrescription = await Prescription.destroy({ where: { id } });

        if (deletedPrescription === 0) {
            return res.status(404).json({
                status: false,
                message: 'Prescription not found.',
            });
        }

        return res.status(200).json({
            status: true,
            message: 'Prescription deleted successfully.',
        });
    } catch (error) {
        console.error("Error deleting prescription:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while deleting the prescription.',
        });
    }
};

module.exports = {
    add_prescription,
    get_all_prescriptions,
    get_prescription_by_id,
    update_prescription,
    delete_prescription,
    get_prescriptions_by_doctor,
    get_prescriptions_by_patient,
    get_prescriptions_by_patientId
};
