const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const { add_inventory_item, get_all_inventory_items, update_inventory_item, delete_inventory_item, get_inventory_item_by_id } = require("../../controllers/pharmacy_controller/pharmacy_inventory.controller");
const { createPharmacist, getPharmacists, deletePharmacist, updatePharmacist, getPharmacistById } = require("../../controllers/pharmacy_controller/pharmacist.controller");
const { uploads } = require("../../middlewares/multer");
const router = express.Router()

router.post("/add_inventory_item", authenticate, add_inventory_item);
router.get("/get_all_inventory_items" ,authenticate, get_all_inventory_items)
router.get("/get_inventory_item_by_id/:id",authenticate,get_inventory_item_by_id)
router.patch("/update_inventory_item/:id" ,authenticate, update_inventory_item)
router.delete("/delete_inventory_item/:id" , authenticate,delete_inventory_item)

router.post("/createPharmacist", uploads.single("profileImage"), authenticate,createPharmacist)
router.get("/getPharmacists",authenticate,getPharmacists)
router.delete("/deletePharmacist/:id",authenticate,deletePharmacist)
router.patch("/updatePharmacist/:id",uploads.single("profileImage"),authenticate,updatePharmacist)
router.get("/getPharmacistById/:id",authenticate,getPharmacistById)
module.exports = router

