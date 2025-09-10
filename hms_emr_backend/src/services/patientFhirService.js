const axios = require("axios");
const dotenv = require("dotenv");
dotenv.config();

const FHIR_BASE_URL = process.env.FHIR_BASE_URL || "http://localhost:8080/fhir";

const createFHIRPatient = async (patientData) => {
  try {
    const {
      fullName, dob, gender, phoneNumber, email, address, adharNo,
      uniqueHealthId, emergencyContact = {}, city, state, postalCode
    } = patientData;

    const fhirPatientPayload = {
      resourceType: "Patient",
      identifier: [
        {
          system: "http://hospital.org/patient-id",
          value: uniqueHealthId || adharNo
        }
      ],
      name: [{
        use: "official",
        given: fullName.split(" ").slice(0, -1),
        family: fullName.split(" ").slice(-1)[0]
      }],
      gender: gender?.toLowerCase(),
      birthDate: dob,
      telecom: [
        {
          system: "phone",
          value: phoneNumber,
          use: "mobile"
        },
        {
          system: "email",
          value: email,
          use: "home"
        }
      ],
      address: [{
        line: [address],
        city: city || "Unknown",
        state: state || "Unknown",
        postalCode: postalCode || "000000",
        country: "India"
      }],
      contact: [
        {
          relationship: [{
            coding: [{
              system: "http://terminology.hl7.org/CodeSystem/v2-0131",
              code: "E",
              display: "Emergency Contact"
            }]
          }],
          name: {
            text: emergencyContact.name || "N/A"
          },
          telecom: [{
            system: "phone",
            value: emergencyContact.phone || "N/A"
          }]
        }
      ],
      communication: [
        {
          language: {
            coding: [{
              system: "urn:ietf:bcp:47",
              code: "hi-IN",
              display: "Hindi"
            }]
          },
          preferred: true
        }
      ]
    };

    const response = await axios.post(`${FHIR_BASE_URL}/Patient`, fhirPatientPayload, {
      headers: {
        "Content-Type": "application/fhir+json",
      },
    });

    console.log("FHIR Patient Created:", response.data.id);
    return response.data;

  } catch (error) {
    console.error("Failed to create FHIR Patient:", error.message);
    throw error;
  }
};

module.exports = {
  createFHIRPatient,
};
