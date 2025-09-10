const axios = require("axios");
const db = require("../../config/config");
const dayjs = require("dayjs");

const Test = db.test; // Renamed to match Sequelize model
const Doctor = db.doctor;
const Patient = db.patient;

const FHIR_BASE_URL = process.env.FHIR_BASE_URL;

const createFhirLabTestRequest = async (labTest) => {
  try {
    const doctor = await Doctor.findByPk(labTest.doctorId);
    const patient = await Patient.findByPk(labTest.patientId);

    if (!doctor?.fhirId || !patient?.fhirId) {
      console.warn("Missing FHIR ID for doctor or patient");
      return;
    }

    const fhirServiceRequest = {
      resourceType: "ServiceRequest",
      status: "active",
      intent: "order",
      code: labTest.testName ? { text: labTest.testName } : undefined,
      subject: {
        reference: `Patient/${patient.fhirId}`,
      },
      requester: {
        reference: `Practitioner/${doctor.fhirId}`,
      },
      occurrenceDateTime: labTest.testDate
        ? dayjs(labTest.testDate).toISOString()
        : undefined,
      note: labTest.comments ? [{ text: labTest.comments }] : undefined, // corrected from labTest.notes
    };

    // Remove undefined fields
    const cleanRequest = JSON.parse(JSON.stringify(fhirServiceRequest));

    const response = await axios.post(`${FHIR_BASE_URL}/ServiceRequest`, cleanRequest, {
      headers: {
        "Content-Type": "application/fhir+json",
      },
    });

    await Test.update( // Ensure model is Test, not LabTest
      { fhirId: response.data.id },
      { where: { id: labTest.id } }
    );

    console.log("FHIR ServiceRequest Created:", response.data.id);
  } catch (err) {
    if (err.response) {
      console.error("FHIR Error:", err.response.data);
    } else {
      console.error("Failed to sync with FHIR server:", err.message);
    }
  }
};

module.exports = { createFhirLabTestRequest };
