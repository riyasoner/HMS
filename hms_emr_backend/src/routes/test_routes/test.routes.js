const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const { add_test, get_all_tests, update_test, delete_test, get_tests_by_lab, get_test_by_id, get_tests_by_admin, get_all_tests_by_type, get_tests_by_patient_id_with_results } = require("../../controllers/test_controller/test.controller");
const router = express.Router()
const {uploads} = require("../../middlewares/multer")
router.post("/add_test", authenticate, add_test);
router.get("/get_all_tests" ,authenticate, get_all_tests)
router.patch("/update_test/:id", uploads.single("resultFile"), authenticate, update_test);
router.delete("/delete_test/:id" , authenticate,delete_test)
router.get("/get_tests_by_lab" , authenticate, get_tests_by_lab)
router.get("/get_test_by_id/:id",get_test_by_id)
router.get("/get_tests_by_admin" , authenticate , get_tests_by_admin)
router.get("/get_all_tests_by_type" ,authenticate, get_all_tests_by_type)
router.get("/get_tests_by_patient_id_with_results" ,authenticate, get_tests_by_patient_id_with_results)
module.exports = router

