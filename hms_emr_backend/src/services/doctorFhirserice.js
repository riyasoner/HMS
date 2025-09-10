const axios = require("axios");

const FHIR_BASE_URL = process.env.FHIR_BASE_URL; // FHIR server base URL from environment

// Function to create a Practitioner in FHIR
const createFHIRPractitioner = async (fullName, dob, gender, email, phoneNumber, address) => {
  // Prepare FHIR Practitioner payload
  const fhirPractitionerPayload = {
    resourceType: "Practitioner",
    name: [{
      use: "official",
      family: fullName.split(" ").slice(-1)[0],
      given: fullName.split(" ").slice(0, -1),
    }],
    gender: gender,
    birthDate: dob,
    telecom: [
      { system: "email", value: email, use: "work" },
      { system: "phone", value: phoneNumber, use: "mobile" },
    ],
    address: [{ text: address }],
  };

  try {
    // Call FHIR API to create Practitioner
    const response = await axios.post(`${FHIR_BASE_URL}/Practitioner`, fhirPractitionerPayload, {
      headers: {
        "Content-Type": "application/fhir+json",
      },
    });

    // If the Practitioner is created successfully, return the FHIR ID
    if (response.data.id) {
      return response.data.id;
    } else {
      throw new Error("Failed to create FHIR Practitioner.");
    }
  } catch (error) {
    console.error("FHIR API Error:", error.message);
    throw new Error("Error creating FHIR Practitioner.");
  }
};

// Export the function to be used in other parts of the application
module.exports = { createFHIRPractitioner };
