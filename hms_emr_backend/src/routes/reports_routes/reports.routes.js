const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const { getWeeklyPatientFlow, getDashboardSummary, getBedSummary, getPharmacyBillingSummary, getTestPieChartData, getLabBarChart, getPredictiveAnalytics } = require("../../controllers/reports_controller/reports.controller");
const { getIncomeExpenseSummary, getRevenueTrends } = require("../../controllers/reports_controller/incomeExpense.contrller");
const router = express.Router()
router.get("/getWeeklyPatientFlow",authenticate,getWeeklyPatientFlow)
router.get("/getDashboardSummary",authenticate,getDashboardSummary)
router.get("/getBedSummary",authenticate,getBedSummary)
router.get("/getPharmacyBillingSummary",authenticate,getPharmacyBillingSummary)
router.get("/getTestPieChartData",authenticate,getTestPieChartData)
router.get("/getLabBarChart",authenticate,getLabBarChart)
router.get("/getPredictiveAnalytics",authenticate,getPredictiveAnalytics)
router.get("/getIncomeExpenseSummary",authenticate,getIncomeExpenseSummary)
router.get("/getRevenueTrends",authenticate,getRevenueTrends)
module.exports = router

