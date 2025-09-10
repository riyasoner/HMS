const express = require("express");
const { add_patient, get_all_patients, get_patient_by_id, update_patient, delete_patient, get_patient_profile, get_doctor_patients, get_patient_overview } = require("../../controllers/patient_controller/patient.controller");
const { uploads } = require("../../middlewares/multer");
const authenticate = require("../../middlewares/authenticate");
const { add_patient_visit_by_doctor, get_patient_visit_detail_ByDate, get_today_patient_visits, get_appointment_date, update_patient_visit_by_doctor } = require("../../controllers/patient_controller/patient_visit.controller");
const { addImaging, getAllImagingByPatient } = require("../../controllers/patient_controller/imaging.controller");
const { createNote, getNotes, getDraftNotes, deleteNote, updateNote } = require("../../controllers/patient_controller/note.controller");
const { createHandoff, getAllHandoffs, getHandoffById, updateHandoff, deleteHandoff } = require("../../controllers/patient_controller/handoff.controller");
const { createBill, getAllBills, getBillById, deleteBillById, updateBillById } = require("../../controllers/patient_controller/bill.controller");
const router = express.Router()

router.post("/add_patient", authenticate, uploads.single("previousMedicalDocuments"), add_patient);
router.get("/get_all_patients" , authenticate,get_all_patients)
router.get("/get_patient_by_id/:id" , get_patient_by_id)
router.patch("/update_patient/:id" , update_patient)
router.delete("/delete_patient/:id" , delete_patient)
router.get("/get_patient_profile" , authenticate ,get_patient_profile)
router.get("/get_doctor_patients" , authenticate,get_doctor_patients)

router.patch("/update_patient" ,authenticate, update_patient)
router.get("/get_patient_overview" , authenticate ,get_patient_overview )
///////////patient_visit_route///////////////////////
router.post("/add_patient_visit_by_doctor" , authenticate, add_patient_visit_by_doctor)
router.get("/get_patient_visit_detail_ByDate" ,authenticate, get_patient_visit_detail_ByDate)
router.get("/get_today_patient_visits" ,authenticate,get_today_patient_visits)
router.get("/get_appointment_date" ,authenticate,get_appointment_date)
router.patch("/update_patient_visit_by_doctor" , authenticate,update_patient_visit_by_doctor)
///////////Imaging_route///////////////////////
router.post("/addImaging" , authenticate,uploads.fields([{ name: "imagingFile" }, { name: "reportFile" }]),addImaging)
router.get("/getAllImagingByPatient",authenticate,getAllImagingByPatient)


///////////note_route///////////////////////
router.post("/createNote",authenticate,createNote)
router.get("/getNotes",authenticate,getNotes)
router.get("/getDraftNotes",authenticate,getDraftNotes)
router.delete("/deleteNote/:noteId",authenticate,deleteNote)
router.patch("/updateNote/:noteId",authenticate,updateNote)

router.post("/createHandoff",authenticate,createHandoff)
router.get("/getAllHandoffs",authenticate,getAllHandoffs)
router.get("/getHandoffById/:id",getHandoffById)
router.patch("/updateHandoff/:id",updateHandoff)
router.delete("/deleteHandoff/:id",deleteHandoff)

router.post("/createBill",authenticate,createBill)
router.get("/getAllBills",authenticate,getAllBills)
router.get("/getBillById/:id",getBillById)
router.delete("/deleteBillById/:id",deleteBillById)
router.patch("/updateBillById/:id",updateBillById)

module.exports = router