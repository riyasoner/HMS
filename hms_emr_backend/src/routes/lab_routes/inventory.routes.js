const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const router = express.Router()
const { addInventory, getAllInventory, updateInventory } = require("../../controllers/lab_controller/inventory.controller");
router.post("/addInventory",  authenticate, addInventory);
router.get("/getAllInventory" ,authenticate, getAllInventory)
router.patch("/updateInventory/:id" ,authenticate, updateInventory)
// router.delete("/delete_test/:id" , authenticate,delete_test)
module.exports = router

