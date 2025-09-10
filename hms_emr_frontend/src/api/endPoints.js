const endpoints = {
    registration: "/hms/registration",
    login: "/hms/login",
    refreshToken: "/hms/refresh_token",
    updatePassword: '/hms/change_password',

    changePassword: "/hms/change_password",

    addPatient: "/hms/add_patient",
    getAllPatients: "/hms/get_all_patients",
    deletePatient: "/hms/delete_patient",
    updatePatient: "/hms/update_patient",
    getPatientById: "/hms/get_patient_by_id",
    getPatientProfile: "/hms/get_patient_profile",
    updatePatientProfile: "/hms/update_patient",
    getDoctorPatients: "/hms/get_doctor_patients",
    getPatientOverview :"/hms/get_patient_overview",

    getAppointments: "/hms/get_appointments",
    getAppointmentsByAdmin: "/hms/get_appointments_by_admin",
    deleteAppointment: "/hms/delete_appointment",
    updateAppointment: "/hms/update_appointment",
    addAppointment: "/hms/add_appointment",
    getAppointmentsByDoctor: "/hms/get_appointments_by_doctor",
    getAppointmentsByPatient: "/hms/get_appointments_by_patient",
    addOutsideAppointment: "/hms/add_outside_appointment",
    cancelAppointment: "/hms/cancel_appointment",
    rescheduleAppointment: "/hms/reschedule_appointment",
    appointmentHistoryForAdmin:"/hms/get_appointment_history_for_admin",
    
    addDoctor: "/hms/add_doctor",
    updateDoctor: "/hms/update_doctor_profile",
    getAllDoctors: "/hms/get_all_doctors",
    getDoctorDetailsById: "/hms/get_doctor_details_by_id",
    getDoctorsByHospitalId: "/hms/get_doctors_by_hospital_id",
    getDoctorProfile: "/hms/get_doctor_profile",

    getDoctorPastVisitDate: "/hms/get_appointment_date",
    doctorPastVisitDateByData: "/hms/get_patient_visit_detail_ByDate",
    updateVisit:"/hms/update_patient_visit_by_doctor",

    appointsIds: "/hms/get_appointments_by_patientId",
    prescriptionsIds: "/hms/get_prescriptions_by_patientId",
    addVisitByDoctor: "/hms/add_patient_visit_by_doctor",
    getDoctorsByUserType: "/hms/get_doctors_by_user_type",


    getAvailabilityByHospital: "/hms/get_availability_by_hospital",
    allAvailabilityDoctorByAdmin: "/hms/get_all_doctors_availability",
    deleteAvailability: "/hms/delete_availability",
    updateAvailability: "/hms/update_availability",
    addAvailability: "/hms/add_availability",
    getAvailabilityById: "/hms/get_availability_by_Id",
    getAvailabilityByDoctor: "/hms/get_availability_by_doctor",
    setUnavailability: "/hms/set_unavailability_by_doctor",

    getAllHospitals: "/hms/get_all_hospitals",
    addHospital: "/hms/add_hospital",

    addPrescription: "/hms/add_prescription",
    updatePrescription: "/hms/update_prescription",
    deletePrescription: "/hms/delete_prescription",
    getPrescriptionsByDoctor: "/hms/get_prescriptions_by_doctor",
    getPrescriptionsByPatient: "/hms/get_prescriptions_by_patient",
    getPrescriptionsByPatientId: "/hms/get_prescriptions_by_patientId",

    addTest: "/hms/add_test",
    getAllTests: "/hms/get_all_tests",
    getTestsByLab: "/hms/get_tests_by_lab",
    updateTest: "/hms/update_test",
    getTestById: "/hms/get_test_by_id",
    getTestsByAdmin: "/hms/get_tests_by_admin",
    getTestsByType: "/hms/get_all_tests_by_type",
    getTestsByPatientIdWithResults: "/hms/get_tests_by_patient_id_with_results",

    createLab: "/hms/createLab",
    getAllLabs: "/hms/getAllLabs",
    deleteLab: "/hms/deleteLab",
    getLabById: "/hms/getLabById",
    updateLab: "/hms/updateLab",

    createReferral: "/hms/create_referral",
    getReferredPatientsByDoctor: "/hms/getReferredPatientsByDoctor",
    getPatientsReferredByLoggedInDoctor: "/hms/getPatientsReferredByLoggedInDoctor",
    updateReferralStatus: "/hms/updateReferralStatus",
    getReferralsByPatientId: "/hms/getReferralsByPatientId",
    getAllReferrals: "/hms/getAllReferrals",
    
    addInventory: "/hms/addInventory",
    getAllInventory: "/hms/getAllInventory",
    updateInventory: "/hms/updateInventory",

    addImaging: "/hms/addImaging",
    getAllImagingByPatient: "/hms/getAllImagingByPatient",

    videoToken:"/hms/videoToken",
    getNotification:"/hms/get_notification",
    declineCall:"/hms/declineCall",
    addTelemedicineAppointment:"/hms/bookAppointment",
    getTeleAppointmentsByPatient:"/hms/getTeleAppointmentsByPatient",
    getTeleAppointmentsByDoctor:"/hms/getTeleAppointmentsByDoctor",
    updateTeleAppointmentStatus:"/hms/updateAppointmentStatus",
    rescheduleAppointment:"/hms/rescheduleAppointment",
   getTeleAppointmentsByAdmin :"/hms/getTeleAppointmentsByAdmin ",
    
    markNotificationsAsRead:"/hms/markNotificationsAsRead",
    getTeleAppointmentsForCalendar :"/hms/getTeleAppointmentsForCalendar",

    getNotes:"/hms/getNotes",
    createNote:"/hms/createNote",
    getDraftNotes:"/hms/getDraftNotes",
    updateNote:"/hms/updateNote",
    deleteNote:"/hms/deleteNote",
    getUserById:"/hms/getUserById",

    createPharmacist:"/hms/createPharmacist",
    getPharmacist:"/hms/getPharmacists",
    deletePharmacist:"/hms/deletePharmacist",
    updatePharmacist:"/hms/updatePharmacist",
    getPharmacistById :"/hms/getPharmacistById",

    add_inventory_item:"/hms/add_inventory_item",
     getAllInventoryItem :"/hms/get_all_inventory_items",
     getInventoryItemById:"/hms/get_inventory_item_by_id",
     updateInventoryItem:"/hms/update_inventory_item",
     deleteInventoryItem:"/hms/delete_inventory_item",

     addPrescription:"/hms/add_prescription",
     getAllPrescription:"/hms/get_all_prescriptions",
     updatePrescription:"/hms/update_prescription",
     deletePrescription:"/hms/delete_prescription",

     addBilling:"/hms/add_billing",
     getAllBilling:"/hms/get_all_billing",
     getBillingById:"/hms/get_billing_by_id",
     deleteBilling:"/hms/delete_billing",
     updateBilling:"/hms/update_billing",
     getBillingByPharmacist:"/hms/get_billing_by_pharmacist",
     getBillingByAdmin:"/hms/get_billing_by_admin",

     createOrder:"/hms/createOrder",
     getAllOrders:"/hms/getAllOrders",
     updateOrder:"/hms/updateOrder",
     getOrderById:"/hms/getOrderById",
     deleteOrder:"/hms/deleteOrder",
     getCombinedInventory:"/hms/getCombinedInventory",
     

     addClaim:'/hms/add_claim',
     getAllClaims:"/hms/get_all_claims",
     getClaimById:"/hms/get_claim_by_id",
     updateClaimsStatus:"/hms/update_claim_status",
     deleteClaim:"/hms/delete_claim",
     getClaimSummary:"/hms/get_claim_summary",

     getAllInvoice:"/hms/get_all_invoice_history",
     addInvoice:"/hms/add_invoice_history",
     deleteInvoice:"/hms/delete_invoice_history",
     updateInvoiceHistory:"/hms/update_invoice_history",
     getInvoiceById:"/hms/get_invoice_history_by_id",


      createDepartMent:"/hms/create_department",
      getAllDepartment:"/hms/get_all_departments",
      updateDepartment:"/hms/update_department",
      deleteDepartment:"/hms/delete_department",
      getDepartmentById:"/hms/get_department_by_id",


      createStaff:"/hms/add_staff",
      getAllStaff:"/hms/get_all_staff",
      getStaffById:"/hms/get_staff_by_id",
      updateStaff:"/hms/update_staff",
      deleteStaff:"/hms/delete_staff",

      changePassword:"/hms/change_password",

      createMaintenanceTask:"/hms/createMaintenanceTask",
      getAllMaintenanceTask:'/hms/getAllMaintenanceTasks',
      getMaintananceTaskById:"/hms/getMaintenanceTaskById",
      updateMaintenanceTask:"/hms/updateMaintenanceTask",
      deleteMaintenanceTask:"/hms/deleteMaintenanceTask",


      createIssue:"/hms/createIssue",
      getAllIssues:"/hms/getAllIssues",
      getIssueById:"/hms/getIssueById",
      updateIssue:"/hms/updateIssue",
      deleteIssue:"/hms/deleteIssue",


      createChecklist:"/hms/createChecklist",
      getAllChecklists:"/hms/getAllChecklists",
      getChecklistById:"/hms/getChecklistById",
      updateChecklist:"/hms/updateChecklist",
      deleteChecklist:"/hms/deleteChecklist",


      createPayroll:"/hms/createPayroll",
      getPayrolls:"/hms/getPayrolls",
      deletePayroll:"/hms/deletePayroll",
      getPayrollById:"/hms/getPayrollById",
      updatePayroll:"/hms/updatePayroll",

      addAttendance:"/hms/markAttendance",
      getAttendance:"/hms/getAttendance",
      updateAttendance:"/hms/updateAttendance",
      deleteAttendance:"/hms/deleteAttendance",
      getAttendanceById:"/hms/getAttendanceById",

      createNotification:"/hms/createNotification",
      getAllNotification:"/hms/getAllNotifications",
      getNotificationById:"/hms/getNotificationById",
      updateNotification:"/hms/updateNotification",
      resendNotification:"/hms/resendNotification",



      bookTeleAppointmentByAdmin:"/hms/bookTeleAppointmentByAdmin",
      getTeleApponmentByAdmin:"/hms/getTeleAppointmentsByAdmin",
      updateTeleAppointmentByAdmin:"/hms/updateTeleAppointmentByAdmin",
      getAppointmentById:'/hms/getAppointmentById',
      updateTeleAppointmentByAdmin:"/hms/updateTeleAppointmentByAdmin",
      updateAppointmentStatus:"/hms/updateAppointmentStatus",
      deleteAppointment:"/hms/deleteAppointment",
      rescheduleAppointment:"/hms/rescheduleAppointment",
      getWeeklyPatientFlow:"/hms/getWeeklyPatientFlow",


      createBed:"/hms/createBed",
      getAllBeds:"/hms/getAllBeds",
      updateBedStatus:"/hms/updateBedStatus",
      getBedById:'/hms/getBedById',
      updateBed:"/hms/updateBed",
      deleteBed:"/hms/deleteBed",
      assignBed:"/hms/assignBed",
      getAllAssignments:"/hms/getAllAssignments",
      getAssignmentById:"/hms/getAssignmentById",
      updateAssignment:"/hms/updateAssignment",
      releaseBedAndMakeAvailable:"/hms/releaseBedAndMakeAvailable",
      getBedSummary:"/hms/getBedSummary",


      getPharmacyBillingSummary:"/hms/getPharmacyBillingSummary",
      getUpcomingAppointments:"/hms/getUpcomingAppointments",
      getTestPieChartData:"/hms/getTestPieChartData",
      getPredictiveAnalytics:"/hms/getPredictiveAnalytics",

      getUserById:"/hms/getUserById",
      updateUserProfile:"/hms/updateUserProfile",

      forgetPassword:"/hms/forget_password",
      resetPassword:"/hms/reset_password",


      updateUserProfile:"/hms/updateUserProfile",
      createHandoff:"/hms/createHandoff",
      getAllHandoff:"/hms/getAllHandoffs",
      getHandoffById:"/hms/getHandoffById",
      updateHandoff:"/hms/updateHandoff",
      deleteHandoff:"/hms/deleteHandoff",
      getTypeWiseAppointments:"/hms/getTypeWiseAppointments",


      createBill:"/hms/createBill",
      getAllBills:"/hms/getAllBills",
      getBillById:"/hms/getBillById",
      updateBillById:"/hms/updateBillById",
      deleteBillById:"/hms/deleteBillById",
      getDashboardSummary:"/hms/getDashboardSummary",
      getRevenueTrends:"/hms/getRevenueTrends",
      getIncomeExpenseSummary:"/hms/getIncomeExpenseSummary",

      getHospitalByUserId:"/hms/get_hospital_by_userId",
      updateHospital:"/hms/update_hospital",
      getOrderSummary:"/hms/getOrderSummary"


      

      












      

      





     





     
}
export default endpoints;