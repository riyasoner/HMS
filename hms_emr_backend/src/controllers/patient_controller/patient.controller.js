const db = require("../../../config/config");
const Patient = db.patient;
const Appointment = db.appointment;
const User = db.user;
const Prescription = db.prescription;
const Test = db.test;
const Imaging = db.imaging;
const Referral = db.referral;
const Doctor = db.doctor;
const bcrypt = require("bcrypt");
const { sendEmail } = require("../../utils/mailService")
const { Op } = require("sequelize");
const path = require("path");
const {createFHIRPatient } = require("../../services/patientFhirService")
const Hospital = db.hospital;
const add_patient = async (req, res) => {
    try {
        const {
            fullName, dob, gender, contact, emergencyContact, adharNo, uniqueHealthId, disease,
            pastMedicalHistory, pastSurgicalHistory, socialHistory, medications, labs, imaging,
            allergies, insuranceProvider, insuranceIdNumber, billingPreference,
            pharmacyName, pharmacistName, currentMedications, pharmacyAddress,
            pharmacyEmail, pharmacyAllergies, refillReminderDate, pharmacyPhoneNumber,
            prescriptionDetails, preferredPharmacy, labName, labTechnicianName, testDate,
            labAddress, labEmail, testResults, nextLabVisitDate, labContactNumber,
            testType, docterNotes, email, phoneNumber, address
        } = req.body;

        const userId = req.user.id;
        const hospitalId = req.user.hospitalId;
        // Generate a random password for the patient
        const generatedPassword = Math.random().toString(36).slice(-8);
        const hashedPassword = await bcrypt.hash(generatedPassword, 10);

        // Create user account for the patient
        const newUser = await User.create({
            email,
            password: hashedPassword,
            userType: "patient",
            gender,
            phoneNo: phoneNumber,
            profileImage: req.file ? `profileImages/${req.file.filename}` : null,
            hospitalId
        });

        // Send login credentials via email
        const emailSent = await sendEmail(
            email,
            "Patient Account Created",
            `Dear ${fullName},

Your patient account has been successfully created.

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

        // Create patient record and associate with the user
        const newPatient = await Patient.create({
            id: newUser.id,
            fullName,
            dob,
            gender,
            contact,
            emergencyContact,
            adharNo,
            uniqueHealthId,
            disease,
            pastMedicalHistory,
            pastSurgicalHistory,
            socialHistory,
            medications,
            labs,
            imaging,
            allergies,
            previousMedicalDocuments: null,
            insuranceProvider,
            insuranceIdNumber,
            billingPreference,
            pharmacyName,
            pharmacistName,
            currentMedications,
            pharmacyAddress,
            pharmacyEmail,
            pharmacyAllergies,
            refillReminderDate,
            pharmacyPhoneNumber,
            prescriptionDetails,
            preferredPharmacy,
            labName,
            labTechnicianName,
            testDate,
            labAddress,
            labEmail,
            testResults,
            nextLabVisitDate,
            labContactNumber,
            testType,
            docterNotes,
            userId: newUser.id, // Link patient to user
            createdBy: userId,
            patientId: newUser.id,
            hospitalId
        });
        try {
            const fhirPatient = await createFHIRPatient({
              fullName,
              dob,
              gender,
              phoneNumber,
              email,
              address,
              adharNo,
              uniqueHealthId,
              emergencyContact,
              city: req.body.city,
              state: req.body.state,
              postalCode: req.body.postalCode
            });
            console.log("FHIR patient created with ID:", fhirPatient.id);
            await newPatient.update({ fhirId: fhirPatient.id });
          } catch (err) {
            console.warn("FHIR patient creation failed.");
          }
                  
        // If a file is uploaded, update the previousMedicalDocuments field
        return res.status(201).json({
            status: true,
            message: `Patient added successfully! Login credentials have been sent to ${email}. The patient's password is ${generatedPassword}. Please save it, as it will only be shown once.`,
            data: newPatient,
        });
    } catch (error) {
        console.error("Error adding patient:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while adding the patient.",
        });
    }
};
const get_all_patients = async (req, res) => {
  try {
    const hospitalId = req.user?.hospitalId;

    if (!hospitalId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized: hospitalId missing from user.",
      });
    }

    let { page, limit } = req.query;

    page = parseInt(page) || 1;
    limit = parseInt(limit) || 5;
    const offset = (page - 1) * limit;

    const { count, rows: patients } = await Patient.findAndCountAll({
      where: { hospitalId },
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });

    if (patients.length === 0) {
      return res.status(404).json({
        status: false,
        message: "No patients found for this hospital.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Patients retrieved successfully.",
      data: patients,
      pagination: {
        totalRecords: count,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        pageSize: limit,
      },
    });
  } catch (error) {
    console.error("Error fetching patients:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while fetching patients.",
    });
  }
};
const get_patient_by_id = async (req, res) => {
    try {
        const { id } = req.params;

        const patient = await Patient.findOne({
            where: { id }
        });

        if (!patient) {
            return res.status(404).json({
                status: false,
                message: 'Patient not found.',
            });
        }

        return res.status(200).json({
            status: true,
            message: 'Patient retrieved successfully.',
            data: patient,
        });
    } catch (error) {
        console.error("Error fetching patient:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while fetching the patient.',
        });
    }
};
const update_patient = async (req, res) => {
    try {
        let { id } = req.params;

        // Check if the logged-in user is a patient
        if (req.user?.usertype === "patient") {
            id = req.user.id; // Use the logged-in patient's ID
        }

        const patient = await Patient.findOne({
            where: { id }
        });

        if (!patient) {
            return res.status(404).json({
                status: false,
                message: 'Patient not found.',
            });
        }

        // Update patient details directly from req.body
        await patient.update(req.body);

        return res.status(200).json({
            status: true,
            message: 'Patient updated successfully.',
            data: patient,
        });
    } catch (error) {
        console.error("Error updating patient:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while updating the patient.',
        });
    }
};
const delete_patient = async (req, res) => {
    try {
        const { id } = req.params;

        const patient = await Patient.findOne({
            where: { id }
        });

        if (!patient) {
            return res.status(404).json({
                status: false,
                message: 'Patient not found.',
            });
        }

        await patient.destroy();

        return res.status(200).json({
            status: true,
            message: 'Patient deleted successfully.',
        });
    } catch (error) {
        console.error("Error deleting patient:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while deleting the patient.',
        });
    }
};
const get_patient_profile = async (req, res) => {
    try {
        const id = req.user.id;
        const patient = await Patient.findOne({
            where: { id: id }
        });

        if (!patient) {
            return res.status(404).json({
                status: false,
                message: 'Patient not found.',
            });
        }

        return res.status(200).json({
            status: true,
            message: 'Patient retrieved successfully.',
            data: patient,
        });
    } catch (error) {
        console.error("Error fetching patient:", error);
        return res.status(500).json({
            status: false,
            message: 'An error occurred while fetching the patient.',
        });
    }
};
const get_doctor_patients = async (req, res) => {
  try {
    const doctorId = req.user.id;

    if (!doctorId) {
      return res.status(400).json({
        status: false,
        message: "Doctor ID is required",
      });
    }

    const patientIds = await Appointment.findAll({
      where: { doctorId },
      attributes: ["patientId"],
      group: ["patientId"],
      raw: true,
    });

    if (patientIds.length === 0) {
      return res.status(404).json({
        status: false,
        message: "No patients found for this doctor",
      });
    }

    const uniquePatientIds = patientIds.map((appt) => appt.patientId);

    const patients = await Patient.findAll({
      where: { id: { [Op.in]: uniquePatientIds } },
    });

    return res.status(200).json({
      status: true,
      message: "Patients retrieved successfully!",
      data: patients,
    });
  } catch (error) {
    console.error("Error fetching patients:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error",
    });
  }
};



const get_patient_overview = async (req, res) => {
    try {
        const userType = req.user.userType;
        const patientId = userType === "patient" ? req.user.id : req.query.patientId;

        if (!patientId) {
            return res.status(400).json({ status: false, message: "Patient ID is required." });
        }

        // ✅ Fetch Patient Details
        const patient = await Patient.findOne({ where: { id: patientId } });

        if (!patient) {
            return res.status(404).json({ status: false, message: "Patient not found." });
        }

        // ✅ Fetch Total Appointments, Medications, and Visits
        const [totalAppointments, totalMedications, totalVisits] = await Promise.all([
            Appointment.count({ where: { patientId } }),
            Prescription.count({ where: { patientId } }),
            Test.count({ where: { patientId, status: "completed" } })
        ]);

        // ✅ Fetch Upcoming Appointments
        const upcomingAppointments = await Appointment.findAll({
            where: {
                patientId,
                appointmentDate: { [Op.gte]: new Date() }
            },
            include: [{ model: Doctor, attributes: ["id", "fullName", "specialization"] }],
            order: [["appointmentDate", "ASC"]],
            limit: 5
        });

        // ✅ Fetch Recent Prescriptions
        const recentPrescriptions = await Prescription.findAll({
            where: { patientId },
            include: [{ model: Doctor, attributes: ["fullName", "specialization"] }],
            order: [["prescriptionDate", "DESC"]],
            limit: 5
        });

        // ✅ Fetch Imaging Records
        const imagingRecords = await Imaging.findAll({
            where: { patientId },
            order: [["createdAt", "DESC"]],
            limit: 5
        });

        const BASE_URL = `${req.protocol}://${req.get("host")}`;  // ✅ Add base URL

        // ✅ Fetch Referrals
        const referrals = await Referral.findAll({
            where: { patientId },
            include: [
                { model: Doctor, as: "referringDoctor", attributes: ["fullName", "specialization"] },
                { model: Doctor, as: "referredToDoctor", attributes: ["fullName", "specialization"] }
            ],
            order: [["createdAt", "DESC"]],
            limit: 5
        });

        // ✅ Prepare the Response Object
        const overview = {
            patientDetails: {
                id: patient.id,
                fullName: patient.fullName,
                contact: patient.contact,
                dob: patient.dob,
                gender: patient.gender,
                disease: patient.disease
            },
            metrics: {
                totalAppointments,
                totalMedications,
                totalVisits,
                upcomingAppointments: upcomingAppointments.map(app => ({
                    doctorName: app.doctor?.fullName || "N/A",
                    specialization: app.doctor?.specialization || "N/A",
                    date: app.appointmentDate,
                    status: app.status,
                    reason: app.purposeOfVisit
                })),
                recentPrescriptions: recentPrescriptions.map(p => ({
                    doctorName: p.doctor?.fullName || "N/A",
                    specialization: p.doctor?.specialization || "N/A",
                    date: p.prescriptionDate,
                    medications: p.medication || []
                })),
                imagingRecords: imagingRecords.map(img => ({
                    type: img.imagingType,
                    date: img.createdAt,
                    reportFile: `${BASE_URL}/reportFile/${path.basename(img.reportFile)}`  // ✅ Added base URL to the file path
                })),
                referrals: referrals.map(ref => ({
                    referringDoctor: ref.referringDoctor?.fullName || "N/A",
                    referredToDoctor: ref.referredToDoctor?.fullName || "N/A",
                    reason: ref.reason,
                    date: ref.referralDate
                }))
            }
        };

        res.status(200).json({
            status: true,
            message: "Patient overview retrieved successfully.",
            data: overview
        });

    } catch (error) {
        console.error("Error fetching patient overview:", error);
        res.status(500).json({
            status: false,
            message: "An error occurred while fetching patient overview."
        });
    }
};


// Export all functions
module.exports = {
    add_patient,
    get_all_patients,
    get_patient_by_id,
    update_patient,
    delete_patient,
    get_patient_profile,
    get_doctor_patients,
    get_patient_overview
};
