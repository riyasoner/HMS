const express = require("express");
const authenticate = require("../../middlewares/authenticate");
 const { add_availability, get_availability_by_doctor, delete_availability, get_availability_by_hospital, get_availability_by_Id, update_availability, set_unavailability_by_doctor, get_all_doctors_availability } = require("../../controllers/doctor_controller/doctor_availability.controller");
const router = express.Router()

router.post("/add_availability", authenticate, add_availability);
router.get("/get_availability_by_doctor/:id" , authenticate,get_availability_by_doctor)
router.delete("/delete_availability/:id" , delete_availability)
router.get("/get_availability_by_hospital",authenticate,get_availability_by_hospital)
router.get("/get_availability_by_doctor",authenticate,get_availability_by_doctor)
router.get("/get_availability_by_Id/:id" ,get_availability_by_Id)
router.patch("/update_availability/:id" ,update_availability)
router.post("/set_unavailability_by_doctor" ,authenticate, set_unavailability_by_doctor)
router.get("/get_all_doctors_availability",authenticate,get_all_doctors_availability)
module.exports = router

