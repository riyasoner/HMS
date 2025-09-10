const axios = require("axios");
const db = require("../../config/config");
const dayjs = require("dayjs");

const Prescription = db.prescription;
const Doctor = db.doctor;
const Patient = db.patient;

const FHIR_BASE_URL = process.env.FHIR_BASE_URL;

const createFhirMedicationRequest = async (prescription) => {
  try {
    const doctor = await Doctor.findByPk(prescription.doctorId);
    const patient = await Patient.findByPk(prescription.patientId);

    if (!doctor?.fhirId || !patient?.fhirId) {
      console.warn("Missing FHIR ID for doctor or patient");
      return;
    }

    const fhirMedicationRequest = {
      resourceType: "MedicationRequest",
      status: "active",
      intent: "order",
      medicationCodeableConcept: prescription.medicineName
        ? { text: prescription.medicineName }
        : undefined,
      subject: {
        reference: `Patient/${patient.fhirId}`,
      },
      requester: {
        reference: `Practitioner/${doctor.fhirId}`,
      },
      authoredOn: prescription.prescriptionDate
        ? dayjs(prescription.prescriptionDate).toISOString()
        : undefined,
      dosageInstruction: prescription.instructions || prescription.dosage
        ? [
            {
              ...(prescription.instructions && { text: prescription.instructions }),
              ...(prescription.frequency || prescription.period || prescription.periodUnit
                ? {
                    timing: {
                      repeat: {
                        ...(prescription.frequency && { frequency: prescription.frequency }),
                        ...(prescription.period && { period: prescription.period }),
                        ...(prescription.periodUnit && { periodUnit: prescription.periodUnit }),
                      },
                    },
                  }
                : {}),
              ...(prescription.route && { route: { text: prescription.route } }),
              ...(prescription.dosage
                ? {
                    doseAndRate: [
                      {
                        doseQuantity: {
                          value: prescription.dosage,
                          ...(prescription.dosageUnit && { unit: prescription.dosageUnit }),
                        },
                      },
                    ],
                  }
                : {}),
            },
          ]
        : undefined,
      dispenseRequest:
        prescription.quantity || prescription.duration
          ? {
              ...(prescription.quantity && {
                quantity: {
                  value: prescription.quantity,
                  ...(prescription.quantityUnit && { unit: prescription.quantityUnit }),
                },
              }),
              ...(prescription.duration && {
                expectedSupplyDuration: {
                  value: prescription.duration,
                  unit: "days",
                },
              }),
            }
          : undefined,
      note: prescription.notes ? [{ text: prescription.notes }] : undefined,
    };

    // Clean up undefined fields (FHIR does not accept them)
    const cleanRequest = JSON.parse(JSON.stringify(fhirMedicationRequest));

    const response = await axios.post(`${FHIR_BASE_URL}/MedicationRequest`, cleanRequest, {
      headers: {
        "Content-Type": "application/fhir+json",
      },
    });

    await Prescription.update(
      { fhirId: response.data.id },
      { where: { id: prescription.id } }
    );

    console.log("FHIR MedicationRequest Created:", response.data.id);
  } catch (err) {
    if (err.response) {
      console.error("FHIR Error:", err.response.data);
    } else {
      console.error("Failed to sync with FHIR server:", err.message);
    }
  }
};

module.exports = { createFhirMedicationRequest };
