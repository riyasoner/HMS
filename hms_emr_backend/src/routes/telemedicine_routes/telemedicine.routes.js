const express = require("express");
const { video_token, getNotifications, declineCall, markNotificationsAsRead } = require("../../controllers/telemedicine_controller/telemedicine.controller");
const router = express.Router()
const authenticate = require("../../middlewares/authenticate");
const controller = require("../../controllers/telemedicine_controller/emailnotification.controller")
const { bookAppointment, getTeleAppointmentsByPatient, getTeleAppointmentsByDoctor, updateAppointmentStatus, getTeleAppointmentsForCalendar, rescheduleAppointment, getTeleAppointmentsForAdminCalendar, getAppointmentById, deleteAppointment } = require("../../controllers/telemedicine_controller/telemedicineAppointment.controller");
const { getTeleAppointmentsByAdmin, bookTeleAppointmentByAdmin, updateTeleAppointmentByAdmin } = require("../../controllers/telemedicine_controller/telemedicineappointmnetAdmin");
router.post("/videoToken" ,video_token)
router.post("/declineCall" ,declineCall)
router.get("/get_notification" ,authenticate ,getNotifications)
router.patch("/markNotificationsAsRead",authenticate,markNotificationsAsRead)
router.post("/bookAppointment",authenticate,bookAppointment)
router.get("/getTeleAppointmentsByPatient" ,authenticate , getTeleAppointmentsByPatient)
router.get("/getTeleAppointmentsByDoctor",authenticate,getTeleAppointmentsByDoctor)
router.patch("/updateAppointmentStatus/:id",updateAppointmentStatus)
router.get("/getTeleAppointmentsForCalendar" ,authenticate,getTeleAppointmentsForCalendar)
router.get("/getTeleAppointmentsForCalendar" ,authenticate,getTeleAppointmentsForCalendar)
router.get("/getTeleAppointmentsForAdminCalendar",authenticate,getTeleAppointmentsForAdminCalendar)
router.patch("/rescheduleAppointment/:id",rescheduleAppointment)
router.post("/bookTeleAppointmentByAdmin",authenticate,bookTeleAppointmentByAdmin)
router.get("/getTeleAppointmentsByAdmin",authenticate,getTeleAppointmentsByAdmin)
router.patch("/updateTeleAppointmentByAdmin/:id",authenticate,updateTeleAppointmentByAdmin)
router.get("/getAppointmentById/:id",authenticate,getAppointmentById)
router.delete("/deleteAppointment",authenticate,deleteAppointment)

router.post("/createNotification",authenticate, controller.createNotification);
router.get("/getAllNotifications",authenticate, controller.getAllNotifications);
router.get("/getNotificationById/:id",authenticate, controller.getNotificationById);
router.patch("/updateNotification/:id",authenticate, controller.updateNotification);
router.delete("/deleteNotification/:id",authenticate, controller.deleteNotification);
router.post("/resendNotification/:id",authenticate, controller.resendNotification);

module.exports = router

