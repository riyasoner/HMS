const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const { create_referral, getReferredPatientsByDoctor, getPatientsReferredByLoggedInDoctor, updateReferralStatus, getReferralsByPatientId, getAllReferrals } = require("../../controllers/referral_controller/referral.controller");
const router = express.Router()

router.post("/create_referral", authenticate, create_referral);
router.get("/getReferredPatientsByDoctor" ,authenticate, getReferredPatientsByDoctor)
router.patch("/updateReferralStatus/:id" ,authenticate, updateReferralStatus)
router.get("/getPatientsReferredByLoggedInDoctor",authenticate,getPatientsReferredByLoggedInDoctor)
router.get("/getReferralsByPatientId" ,authenticate,getReferralsByPatientId)
router.get("/getAllReferrals",authenticate,getAllReferrals)
module.exports = router

