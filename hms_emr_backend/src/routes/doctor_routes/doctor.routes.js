const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const { add_doctor, get_all_doctors, get_doctor_by_id, update_doctor, delete_doctor, get_doctors_by_hospital_id, get_doctor_details_by_id, get_doctor_profile, update_doctor_profile, get_doctors_by_user_type } = require("../../controllers/doctor_controller/doctor.controller");
const { uploads } = require("../../middlewares/multer");
const { get_prescriptions_by_doctor } = require("../../controllers/prescription_controller/prescription.controller");
const router = express.Router()

router.post("/add_doctor", uploads.single("doctorProfile"), authenticate, add_doctor);
router.get("/get_all_doctors" , authenticate,get_all_doctors)
router.get("/get_doctor_by_id/:id" , get_doctor_by_id)
router.get("/get_doctor_details_by_id/:id" , get_doctor_details_by_id)
router.get("/get_doctor_profile" , authenticate, get_doctor_profile)
router.get("/get_prescriptions_by_doctor" , authenticate,get_prescriptions_by_doctor)
router.patch("/update_doctor/:id" , update_doctor)
router.delete("/delete_doctor/:id" , delete_doctor)
router.get("/get_doctors_by_hospital_id/:hospitalId" , get_doctors_by_hospital_id)
router.patch("/update_doctor_profile" ,uploads.single("doctorProfile"),authenticate, update_doctor_profile)

router.get("/get_doctors_by_user_type" ,authenticate ,get_doctors_by_user_type)

module.exports = router

