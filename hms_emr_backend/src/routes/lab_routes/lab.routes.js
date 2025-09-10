const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const { createLab, getAllLabs, deleteLab, getLabById, updateLab } = require("../../controllers/lab_controller/lab.controller");
const router = express.Router()
const {uploads} = require("../../middlewares/multer")
router.post("/createLab", uploads.single("accreditationCertificate"), authenticate, createLab);
router.get("/getAllLabs" ,authenticate, getAllLabs)
router.patch("/updateLab/:id" ,uploads.single("accreditationCertificate"),authenticate, updateLab)
router.get("/getLabById/:id",getLabById)
router.delete("/deleteLab/:id" , authenticate,deleteLab)
module.exports = router

