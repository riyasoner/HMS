const db = require('../../../config/config');
const PatientVisit = db.patient_visit;
const Patient = db.patient;
const Appointment = db.appointment;
const Prescription = db.prescription;
const { Op } = require("sequelize");
const moment = require("moment");

const add_patient_visit_by_doctor = async (req, res) => {
    try {
        const userType = req.user.userType;
        // const doctorId = req.user.id;

        const {
            patientId,
            appointmentId,
            visitDate,
            visitType,
            symptoms,
            diagnosis,
            treatmentPlan,
            testsOrdered,
            vitalSigns,
            nurseNotes,
            doctorNotes,
            prescriptionId,
            billingAmount,
            paymentStatus,
        } = req.body;

        // ✅ Check if patient exists
        const patient = await Patient.findByPk(patientId);
        if (!patient) {
            return res.status(404).json({ message: "Patient not found." });
        }

        // ✅ Prepare visit data
        const visitData = {
            patientId,
            appointmentId: appointmentId || null,
            visitDate: visitDate || null,
            visitType,
            symptoms: symptoms || null,
            diagnosis: diagnosis || null,
            treatmentPlan: treatmentPlan || null,
            testsOrdered: testsOrdered ? JSON.stringify(testsOrdered) : null,
            vitalSigns: vitalSigns ? JSON.stringify(vitalSigns) : null,
            nurseNotes: nurseNotes || null,
            doctorNotes: doctorNotes || null,
            prescriptionId: prescriptionId || null,
            billingAmount: billingAmount || null,
            paymentStatus: paymentStatus || 'pending',
        };

        // ✅ Only store doctorId if the user is a doctor
        // if (userType === "doctor") {
        //     visitData.doctorId = doctorId;
        // }

        // ✅ Create visit record
        const newVisit = await PatientVisit.create(visitData);

        return res.status(201).json({
            message: "Visit details added successfully!",
            visit: newVisit
        });

    } catch (error) {
        console.error("Error adding visit details:", error);
        return res.status(500).json({ message: "Internal server error.", error: error.message });
    }
};

const get_patient_visit_detail_ByDate = async (req, res) => {
    try {
        let { patientId, date } = req.query;

        // If userType is "patient", use their ID from req.user
        if (req.user.userType === "patient") {
            patientId = req.user.id; // Assuming `id` is the patient's ID
        }

        if (!patientId) {
            return res.status(400).json({ success: false, message: "Patient ID is required." });
        }

        // Use provided date or default to the current date in YYYY-MM-DD format
        const visitDate = date ? date : moment().format("YYYY-MM-DD");

        const visits = await PatientVisit.findAll({
            where: {
                patientId,
                visitDate: {
                    [Op.between]: [`${visitDate} 00:00:00`, `${visitDate} 23:59:59`]
                }
            },
            include: [Prescription] // Directly including the Prescription model without alias
        });

        if (visits.length === 0) {
            return res.status(404).json({ success: false, message: "No visits found for this patient on this date." });
        }

        const formattedVisits = visits.map(visit => ({
            ...visit.toJSON(),
            testsOrdered: visit.testsOrdered ? JSON.parse(visit.testsOrdered) : [], // Convert string to JSON array
            vitalSigns: visit.vitalSigns ? JSON.parse(visit.vitalSigns) : {} // Convert string to JSON object
        }));
        return res.status(200).json({ success: true, data: formattedVisits });
    } catch (error) {
        console.error("Error fetching visits:", error);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};


const get_today_patient_visits = async (req, res) => {
    try {
        let { patientId } = req.query;

        // If userType is "patient", use their ID from req.user
        if (req.user.userType === "patient") {
            patientId = req.user.id; // Assuming `id` is the patient's ID
        }

        if (!patientId) {
            return res.status(400).json({ success: false, message: "Patient ID is required." });
        }

        // Get today's date in YYYY-MM-DD format
        const todayDate = moment().format("YYYY-MM-DD");

        const visits = await PatientVisit.findAll({
            where: {
                patientId,
                visitDate: {
                    [Op.between]: [`${todayDate} 00:00:00`, `${todayDate} 23:59:59`]
                }
            },
            include: [Prescription] // Directly including the Prescription model without alias
        });

        if (visits.length === 0) {
            return res.status(404).json({ success: false, message: "No visits found for this patient today." });
        }

        return res.status(200).json({ success: true, data: visits });
    } catch (error) {
        console.error("Error fetching today's visits:", error);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};

const get_appointment_date = async (req, res) => {
    try {
        let { patientId } = req.query;

        // If userType is "patient", use their ID from req.user
        if (req.user.userType === "patient") {
            patientId = req.user.id; // Assuming `id` is the patient's ID
        }

        if (!patientId) {
            return res.status(400).json({ message: "Patient ID is required" });
        }

        const appointments = await Appointment.findAll({
            where: { patientId },
            attributes: ['appointmentDate'],
            order: [['appointmentDate', 'DESC']]
        });

        if (!appointments.length) {
            return res.status(404).json({ message: "No history found for this patient" });
        }

        return res.status(200).json({ status: true, message: "Appointment dates retrieved successfully!", data: appointments });
    } catch (error) {
        console.error("Error fetching appointments:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};
const update_patient_visit_by_doctor = async (req, res) => {
    try {
        const visitId = req.query.id;

        const visit = await PatientVisit.findByPk(visitId);
        if (!visit) {
            return res.status(404).json({ message: "Visit not found.", status: false });
        }

        // Stringify fields if necessary (modify this if your DB supports JSON natively)
        if (req.body.testsOrdered) {
            req.body.testsOrdered = JSON.stringify(req.body.testsOrdered);
        }
        if (req.body.vitalSigns) {
            req.body.vitalSigns = JSON.stringify(req.body.vitalSigns);
        }

        await visit.update(req.body);

        return res.status(200).json({
            message: "Visit details updated successfully!",
            visit,
            status: true
        });

    } catch (error) {
        console.error("Error updating visit details:", error);
        return res.status(500).json({ status: false, message: "Internal server error.", error: error.message });
    }
};


module.exports = {
    add_patient_visit_by_doctor,
    get_patient_visit_detail_ByDate,
    get_today_patient_visits,
    get_appointment_date,
    update_patient_visit_by_doctor
}