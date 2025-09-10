// fhirService.js
const axios = require('axios');

const FHIR_SERVER_URL = 'http://localhost:8080/fhir';

const createFHIRPatient = async (patientData) => {
    try {
        const response = await axios.post(
            `${FHIR_SERVER_URL}/Patient`,
            patientData,
            {
                headers: {
                    'Content-Type': 'application/fhir+json'
                }
            }
        );
        return response.data;
    } catch (error) {
        console.error("FHIR patient creation failed:", error.message);
        throw error;
    }
};
const createFHIROrganization = async (organizationData) => {
    try {
        const response = await axios.post(
            `${FHIR_SERVER_URL}/Organization`,
            organizationData,
            {
                headers: {
                    'Content-Type': 'application/fhir+json'
                }
            }
        );
        return response.data;
    } catch (error) {
        console.error("FHIR organization creation failed:", error.message);
        throw error;
    }
};
const createFHIRPractitioner = async (practitionerData) => {
    try {
        const response = await axios.post(
            `${FHIR_SERVER_URL}/Practitioner`,
            practitionerData,
            {
                headers: {
                    'Content-Type': 'application/fhir+json'
                }
            }
        );
        return response.data;
    } catch (error) {
        console.error("FHIR practitioner creation failed:", error.message);
        throw error;
    }
}
const createFHIRAppointment = async (appointmentData) => {
    try {
        const response = await axios.post(
            `${FHIR_SERVER_URL}/Appointment`,
            appointmentData,
            {
                headers: {
                    'Content-Type': 'application/fhir+json'
                }
            }
        );
        return response.data;
    } catch (error) {
        console.error("FHIR appointment creation failed:", error.message);
        throw error;
    }
};


module.exports = {
    createFHIRPatient,
    createFHIROrganization,
    createFHIRPractitioner

};
