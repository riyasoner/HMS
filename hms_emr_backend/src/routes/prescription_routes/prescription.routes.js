const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const { add_prescription, get_all_prescriptions, update_prescription, delete_prescription, get_prescriptions_by_patient, get_prescriptions_by_patientId } = require("../../controllers/prescription_controller/prescription.controller");
const router = express.Router()

router.post("/add_prescription", authenticate, add_prescription);
router.get("/get_all_prescriptions" ,authenticate, get_all_prescriptions)
router.patch("/update_prescription/:id" ,authenticate, update_prescription)
router.delete("/delete_prescription/:id" , authenticate,delete_prescription)
router.get("/get_prescriptions_by_patient",authenticate,get_prescriptions_by_patient)
router.get("/get_prescriptions_by_patientId" ,authenticate,get_prescriptions_by_patientId)
module.exports = router

