const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const { add_claim, get_all_claims, get_claim_by_id, update_claim_status, delete_claim, get_claim_summary } = require("../../controllers/claim_controller/claim.controller");
const router = express.Router()

router.post("/add_claim", authenticate, add_claim);
router.get("/get_all_claims" ,authenticate, get_all_claims)
router.get("/get_claim_by_id/:id",authenticate,get_claim_by_id)
router.patch("/update_claim_status/:id" ,authenticate, update_claim_status)
router.delete("/delete_claim/:id" , authenticate,delete_claim)
router.get("/get_claim_summary",authenticate,get_claim_summary)
module.exports = router

