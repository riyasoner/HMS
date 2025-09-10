require('dotenv').config()
const { DB_HOST, DB_NAME, DB_USERNAME, DB_PASSWORD } = process.env
const { Sequelize, DataTypes } = require('sequelize')

const sequelize = new Sequelize(DB_NAME, DB_USERNAME, DB_PASSWORD, {
    host: DB_HOST,
    dialect: 'mysql',
    logging: false,

})

try {
    sequelize.authenticate();
    console.log("Connection has been establised successfully with DataBase...!")
} catch (error) {
    console.error("Unable to connect to the database", error)
}

const db = {}
db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.sequelize.sync({ alter: true });

db.user = require("../src/models/user_model/user.model")(sequelize, DataTypes)
db.patient = require("../src/models/patient_model/patient.model")(sequelize ,DataTypes)
db.doctor = require("../src/models/doctor_model/doctor.model")(sequelize,DataTypes)
db.doctor_availability = require("../src/models/doctor_model/doctor_availability.model")(sequelize ,DataTypes)
db.hospital = require("../src/models/hospital_model/hospital.model")(sequelize,DataTypes)
db.appointment = require("../src/models/appointment/appointment.model")(sequelize,DataTypes)
db.test = require("../src/models/Lab_model/test.model")(sequelize , DataTypes)
db.prescription = require("../src/models/prescription_model/prescription.model")(sequelize,DataTypes)
db.pharmacy_inventory = require("../src/models/pharmacy_model/pharmacy_inventory.model")(sequelize,DataTypes )
db.pharmacy_billing = require("../src/models/pharmacy_model/pharmacy_billing.model")(sequelize,DataTypes)
db.claim = require("../src/models/claim_model/claim.model")(sequelize,DataTypes)
db.invoice_history = require("../src/models/invoice_model/invoice_history.model")(sequelize,DataTypes)
db.patient_visit = require("../src/models/patient_model/patientVisit")(sequelize,DataTypes)
db.lab = require("../src/models/Lab_model/lab.model")(sequelize,DataTypes)
db.referral = require("../src/models/referral_model/referral_model")(sequelize,DataTypes)
db.lab_inventory = require("../src/models/Lab_model/inventory.model")(sequelize , DataTypes)
db.imaging = require("../src/models/patient_model/patientImaging")(sequelize , DataTypes)
db.videoSession = require("../src/models/telemedicine_model/videosession.model")(sequelize,DataTypes)
db.notification = require("../src/models/telemedicine_model/notification.module")(sequelize ,DataTypes)
db.telemedicineAppointment = require("../src/models/telemedicine_model/telemedicineAppointment.model")(sequelize ,DataTypes)
db.note = require("../src/models/patient_model/patientNotes")(sequelize,DataTypes)
db.order = require("../src/models/procurement_model/order.model")(sequelize,DataTypes)
db.department = require("../src/models/department_model/department.model")(sequelize,DataTypes)
db.staff = require("../src/models/Administritivemodel/staff.model")(sequelize,DataTypes)
db.maintenanceSchedule = require("../src/models/Administritivemodel/maintenance.model")(sequelize,DataTypes)
db.issue = require("../src/models/Administritivemodel/issue.model")(sequelize,DataTypes)
db.complianceChecklist  = require("../src/models/Administritivemodel/compliances.model")(sequelize,DataTypes)
db.payroll = require("../src/models/Administritivemodel/payroll.model")(sequelize,DataTypes)
db.attendance = require("../src/models/Administritivemodel/staffAttendence.model")(sequelize,DataTypes)
db.notification  = require("../src/models/telemedicine_model/mailnotification")(sequelize,DataTypes)
db.bedAssign =  require("../src/models/procurement_model/bedAssignment.model")(sequelize,DataTypes)
db.bed = require("../src/models/procurement_model/bed.model")(sequelize,DataTypes)
db.handoff = require("../src/models/patient_model/handoffPatient")(sequelize,DataTypes)
db.bill = require("../src/models/patient_model/bill.model")(sequelize,DataTypes)
require('./association')(db);

module.exports = db;

