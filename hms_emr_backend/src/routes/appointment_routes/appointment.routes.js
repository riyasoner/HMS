const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const { add_appointment, get_appointments_by_doctor, get_appointments_by_hospital, get_all_appointments, update_appointment, delete_appointment, available_slots, get_appointments, get_appointments_by_admin, get_appointments_by_patient, addOutsideAppointment, cancel_appointment, reschedule_appointment, get_appointments_by_patientId, get_appointment_history_for_admin, getUpcomingAppointments, getTypeWiseAppointments } = require("../../controllers/appointment_controller/appointment.controller");
const router = express.Router()

router.post("/add_appointment", authenticate, add_appointment);
router.get("/get_appointments_by_doctor" , authenticate,get_appointments_by_doctor)
router.get("/get_appointments_by_hospital/:id" , get_appointments_by_hospital)
router.get("/get_all_appointments" , get_all_appointments)
router.patch("/update_appointment/:id" ,authenticate, update_appointment)
router.delete("/delete_appointment/:id" ,authenticate, delete_appointment)
router.get("/available_slots_by_doctorId" , available_slots)
router.get("/get_appointments" , authenticate,get_appointments)
router.get("/get_appointments_by_admin" , authenticate , get_appointments_by_admin)
router.get("/get_appointments_by_patient" , authenticate , get_appointments_by_patient)
router.post("/add_outside_appointment" , addOutsideAppointment)
router.patch("/cancel_appointment/:id" ,cancel_appointment)
router.patch("/reschedule_appointment/:appointmentId" , reschedule_appointment)
router.get("/get_appointments_by_patientId",get_appointments_by_patientId)
router.get("/get_appointment_history_for_admin",authenticate,get_appointment_history_for_admin)
router.get("/getUpcomingAppointments",authenticate,getUpcomingAppointments)
router.get("/getTypeWiseAppointments",authenticate,getTypeWiseAppointments)
module.exports = router

