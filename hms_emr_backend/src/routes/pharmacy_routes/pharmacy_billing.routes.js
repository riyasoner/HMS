const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const { add_billing,  get_all_billing, get_billing_by_id, update_billing, delete_billing, get_billing_by_pharmacist, get_billing_by_admin } = require("../../controllers/pharmacy_controller/pharmacy_billing.controller");
const router = express.Router()

router.post("/add_billing", authenticate, add_billing);
router.get("/get_all_billing" ,authenticate, get_all_billing)
router.get("/get_billing_by_id/:id",authenticate,get_billing_by_id)
router.patch("/update_billing/:id" ,authenticate, update_billing)
router.delete("/delete_billing/:id" , authenticate,delete_billing)
router.get("/get_billing_by_pharmacist",authenticate,get_billing_by_pharmacist)
router.get("/get_billing_by_admin",authenticate,get_billing_by_admin)
module.exports = router

