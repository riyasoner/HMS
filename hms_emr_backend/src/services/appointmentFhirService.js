const dayjs = require("dayjs");
const customParseFormat = require("dayjs/plugin/customParseFormat");
dayjs.extend(customParseFormat);

const axios = require("axios");
const db = require("../../config/config");

const Doctor = db.doctor;
const Patient = db.patient;
const FHIR_BASE_URL = process.env.FHIR_BASE_URL;
const Appointment = db.appointment;
const createFhirAppointment = async (appointment) => {
  try {
    const doctor = await Doctor.findByPk(appointment.doctorId);
    const patient = await Patient.findByPk(appointment.patientId);

    if (!doctor?.fhirId || !patient?.fhirId) {
      console.warn("Missing FHIR ID for doctor or patient");
      return;
    }

    const start = dayjs(
      `${appointment.appointmentDate} ${appointment.appointmentStartTime}`,
      "YYYY-MM-DD HH:mm"
    ).toISOString();

    const end = dayjs(
      `${appointment.appointmentDate} ${appointment.appointmentEndTime}`,
      "YYYY-MM-DD HH:mm"
    ).toISOString();

    const fhirAppointment = {
      resourceType: "Appointment",
      status: "booked",
      description: appointment.purposeOfVisit,
      start,
      end,
      participant: [
        {
          actor: {
            reference: `Practitioner/${doctor.fhirId}`,
          },
          status: "accepted",
        },
        {
          actor: {
            reference: `Patient/${patient.fhirId}`,
          },
          status: "accepted",
        },
      ],
    };

    const response = await axios.post(`${FHIR_BASE_URL}/Appointment`, fhirAppointment, {
      headers: {
        "Content-Type": "application/fhir+json",
      },
    });
    await Appointment.update(
        { fhirId: response.data.id },
        { where: { id: appointment.id } }
      );
      
    console.log("FHIR Appointment Created:", response.data.id);
  } catch (err) {
    if (err.response) {
      console.error("FHIR Error:", err.response.data);
    } else {
      console.error("Failed to sync with FHIR server:", err.message);
    }
  }
};

module.exports = { createFhirAppointment };
