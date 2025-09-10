const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const { add_invoice_history, get_all_invoice_history, update_invoice_history, delete_invoice_history, get_invoice_history_by_id } = require("../../controllers/invoice_controller/invoice_history.controller");
const router = express.Router()

router.post("/add_invoice_history", authenticate, add_invoice_history   );
router.get("/get_all_invoice_history" ,authenticate, get_all_invoice_history)
router.patch("/update_invoice_history/:id" ,authenticate, update_invoice_history)
router.delete("/delete_invoice_history/:id" , authenticate,delete_invoice_history)
router.get("/get_invoice_history_by_id/:id",get_invoice_history_by_id)
module.exports = router

