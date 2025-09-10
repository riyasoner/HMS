// routes/departmentRoutes.js
const express = require("express");
const router = express.Router();
const {
  create_department,
  get_all_departments,
  update_department,
  delete_department,
  get_department_by_id
} = require("../../controllers/department_controller/department.controller");
const authenticate = require("../../middlewares/authenticate");

router.post("/create_department", authenticate, create_department);
router.get("/get_all_departments", authenticate, get_all_departments);
router.patch("/update_department/:id", authenticate, update_department);
router.delete("/delete_department/:id", authenticate, delete_department);
router.get("/get_department_by_id/:id",authenticate,get_department_by_id)

module.exports = router;
