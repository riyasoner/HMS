const express = require("express");
const { uploads } = require("../../middlewares/multer");
const authenticate = require("../../middlewares/authenticate");
const { add_hospital, get_all_hospitals, get_hospital_by_id, update_hospital, delete_hospital, get_hospital_by_userId } = require("../../controllers/hospital_controller/hospital.controller");
const router = express.Router()

router.post("/add_hospital", add_hospital);
router.get("/get_all_hospitals" , get_all_hospitals)
router.get("/get_hospital_by_id/:id" , get_hospital_by_id)
router.patch("/update_hospital/:id" , update_hospital)
router.delete("/delete_hospital/:id" , delete_hospital)
router.get("/get_hospital_by_userId",authenticate,get_hospital_by_userId)
module.exports = router