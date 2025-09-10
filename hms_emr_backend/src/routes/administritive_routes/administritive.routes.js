const express = require('express');
const router = express.Router();
const staffController = require('../../controllers/Administritive_controller/administrirtive.controller');
const maintenanceController  = require("../../controllers/Administritive_controller/maintenance.controller");
const issueController = require("../../controllers/Administritive_controller/issue.controller")
const checklistController = require("../../controllers/Administritive_controller/compliance.controller")
const payrollController  = require("../../controllers/Administritive_controller/payroll.controller")
const attendanceController = require("../../controllers/Administritive_controller/staffAttendence.controller")
const authenticate = require("../../middlewares/authenticate");

router.post('/add_staff', authenticate, staffController.add_staff);
router.get('/get_all_staff',authenticate ,staffController.get_all_staff);
router.get('/get_staff_by_id/:id',authenticate ,staffController.get_staff_by_id);
router.patch('/update_staff/:id', authenticate,staffController.update_staff);
router.delete('/delete_staff/:id', authenticate,staffController.delete_staff);


router.post("/createMaintenanceTask",authenticate, maintenanceController.createMaintenanceTask);
router.get("/getAllMaintenanceTasks",authenticate, maintenanceController.getAllMaintenanceTasks);
router.get("/getMaintenanceTaskById/:id",authenticate, maintenanceController.getMaintenanceTaskById);
router.patch("/updateMaintenanceTask/:id",authenticate, maintenanceController.updateMaintenanceTask);
router.delete("/deleteMaintenanceTask/:id",authenticate, maintenanceController.deleteMaintenanceTask);

router.post("/createIssue",authenticate, issueController.createIssue);
router.get("/getAllIssues",authenticate, issueController.getAllIssues);
router.get("/getIssueById/:id",authenticate, issueController.getIssueById);
router.patch("/updateIssue/:id",authenticate, issueController.updateIssue);
router.delete("/deleteIssue/:id",authenticate, issueController.deleteIssue);

router.post("/createChecklist",authenticate, checklistController.createChecklist);
router.get("/getAllChecklists",authenticate, checklistController.getAllChecklists);
router.get("/getChecklistById/:id",authenticate, checklistController.getChecklistById);
router.patch("/updateChecklist/:id",authenticate, checklistController.updateChecklist);
router.delete("/deleteChecklist/:id",authenticate, checklistController.deleteChecklist);

router.post("/createPayroll",authenticate,payrollController.createPayroll)
router.get("/getPayrolls",authenticate,payrollController.getPayrolls)
router.get("/getPayrollById/:id",authenticate,payrollController.getPayrollById)
router.patch("/updatePayroll/:id",authenticate,payrollController.updatePayroll)
router.delete("/deletePayroll/:id",authenticate,payrollController.deletePayroll)

router.post('/markAttendance',authenticate, attendanceController.markAttendance);
router.patch('/updateAttendance/:id',authenticate, attendanceController.updateAttendance);
router.get('/getAttendance',authenticate, attendanceController.getAttendance);
router.delete('/deleteAttendance/:id',authenticate, attendanceController.deleteAttendance);
router.get("/getAttendanceById/:id",authenticate,attendanceController.getAttendanceById)


module.exports = router;
