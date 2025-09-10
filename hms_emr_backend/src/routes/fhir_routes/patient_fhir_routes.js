// patient_fhir_routes.js (CommonJS version)
const express = require('express');
const axios = require('axios');
const router = express.Router();

const FHIR_BASE_URL = 'http://localhost:8080/fhir';
const HEADERS = {
  'Content-Type': 'application/fhir+json',
  Accept: 'application/fhir+json',
};

// 🔹 CREATE Patient
router.post('/', async (req, res) => {
  try {
    const response = await axios.post(`${FHIR_BASE_URL}/Patient`, req.body, {
      headers: HEADERS,
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 GET Patient
router.get('/Patient', async (req, res) => {
    console.log("h")

  try {
    const response = await axios.get(`${FHIR_BASE_URL}/Patient`, {
      headers: HEADERS,
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.get("/pa",()=>{
console.log("helo")
})
// 🔹 UPDATE Patient
router.put('/:id', async (req, res) => {
  try {
    const response = await axios.put(`${FHIR_BASE_URL}/Patient/${req.params.id}`, req.body, {
      headers: HEADERS,
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 DELETE Patient
router.delete('/:id', async (req, res) => {
  try {
    await axios.delete(`${FHIR_BASE_URL}/Patient/${req.params.id}`, {
      headers: HEADERS,
    });
    res.json({ message: 'Patient deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
