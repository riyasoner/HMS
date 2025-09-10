const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const { getCombinedInventory } = require("../../controllers/procurement_controller/inventory_tracking");
const { createOrder, getAllOrders, getOrderById, updateOrder, deleteOrder, getOrderSummary } = require("../../controllers/procurement_controller/order.controller");
const { getAllBeds, updateBedStatus, deleteBed, getBedById, createBed, updateBed } = require("../../controllers/procurement_controller/bed.controller");
const assignBedcontroller = require("../../controllers/procurement_controller/bedAssign.controller")
const router = express.Router()

router.get("/getCombinedInventory", authenticate, getCombinedInventory);

router.post("/createOrder",authenticate,createOrder)
router.get("/getAllOrders",authenticate,getAllOrders)
router.get("/getOrderById/:id",authenticate,getOrderById)
router.patch("/updateOrder/:id",authenticate,updateOrder)
router.delete("/deleteOrder/:id",authenticate,deleteOrder)
router.get("/getOrderSummary",authenticate,getOrderSummary)

router.post("/createBed",authenticate,createBed)
router.get("/getAllBeds",authenticate,getAllBeds)
router.patch("/updateBedStatus/:id",authenticate,updateBedStatus)
router.delete("/deleteBed/:id",authenticate,deleteBed)
router.get("/getBedById/:id",authenticate,getBedById)
router.patch("/updateBed/:id",authenticate,updateBed)

router.post("/assignBed",authenticate, assignBedcontroller.assignBed);
router.get("/getAllAssignments",authenticate, assignBedcontroller.getAllAssignments);
router.get("/getAssignmentById/:id",authenticate, assignBedcontroller.getAssignmentById);
router.patch("/updateAssignment/:id",authenticate, assignBedcontroller.updateAssignment);
router.patch("/releaseBedAndMakeAvailable/:id",authenticate,assignBedcontroller.releaseBedAndMakeAvailable)


module.exports = router

