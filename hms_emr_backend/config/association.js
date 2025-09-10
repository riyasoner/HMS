module.exports = (db) => {
    /////////////// Appointment Associations //////////////////////

    db.user.hasMany(db.appointment, { foreignKey: 'userId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.appointment.belongsTo(db.user, { foreignKey: 'userId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    db.patient.hasMany(db.appointment, { foreignKey: 'patientId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.appointment.belongsTo(db.patient, { foreignKey: 'patientId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    db.doctor.hasMany(db.appointment, { foreignKey: 'doctorId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.appointment.belongsTo(db.doctor, { foreignKey: 'doctorId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    /////////////// TELEMEDICINE Appointment Associations //////////////////////
    db.doctor.hasMany(db.telemedicineAppointment, { foreignKey: 'doctorId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.telemedicineAppointment.belongsTo(db.doctor, { foreignKey: 'doctorId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    db.patient.hasMany(db.telemedicineAppointment, { foreignKey: 'patientId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.telemedicineAppointment.belongsTo(db.patient, { foreignKey: 'patientId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });


    /////////////// Test Associations //////////////////////

    db.patient.hasMany(db.test, { foreignKey: 'patientId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.test.belongsTo(db.patient, { foreignKey: 'patientId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    db.doctor.hasMany(db.test, { foreignKey: 'doctorId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.test.belongsTo(db.doctor, { foreignKey: 'doctorId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    db.lab.hasMany(db.test, { foreignKey: 'labId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });   // One lab can handle many tests
    db.test.belongsTo(db.lab, { foreignKey: 'labId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });  // Each test belongs to one lab

    /////////////// Prescription Associations //////////////////////

    db.patient.hasMany(db.prescription, { foreignKey: 'patientId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.prescription.belongsTo(db.patient, { foreignKey: 'patientId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    db.doctor.hasMany(db.prescription, { foreignKey: 'doctorId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.prescription.belongsTo(db.doctor, { foreignKey: 'doctorId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    /////////////////// PharmacyBilling Associations//////////////////////////

    db.patient.hasMany(db.pharmacy_billing, { foreignKey: "patientId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.pharmacy_billing.belongsTo(db.patient, { foreignKey: "patientId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    db.pharmacy_billing.belongsTo(db.prescription, { foreignKey: "prescriptionId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.prescription.hasMany(db.pharmacy_billing, { foreignKey: "prescriptionId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    /////////////////// Claim Associations //////////////////////////

    db.patient.hasMany(db.claim, { foreignKey: "patientId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.claim.belongsTo(db.patient, { foreignKey: "patientId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    db.hospital.hasMany(db.claim, { foreignKey: "hospitalId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.claim.belongsTo(db.hospital, { foreignKey: "hospitalId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    /////////////////// InvoiceHistory Associations //////////////////////////

    db.patient.hasMany(db.invoice_history, { foreignKey: "patientId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.invoice_history.belongsTo(db.patient, { foreignKey: "patientId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    db.hospital.hasMany(db.invoice_history, { foreignKey: "hospitalId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.invoice_history.belongsTo(db.hospital, { foreignKey: "hospitalId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    db.doctor.hasMany(db.invoice_history, { foreignKey: "doctorId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.invoice_history.belongsTo(db.doctor, { foreignKey: "doctorId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    db.user.hasMany(db.invoice_history, { foreignKey: "userId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.invoice_history.belongsTo(db.user, { foreignKey: "userId", onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    //////////////////////////////doctor_availability associtaion /////////////////////
    db.doctor.hasMany(db.doctor_availability, {
        foreignKey: "doctorId",
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    });
    db.doctor_availability.belongsTo(db.doctor, {
        foreignKey: "doctorId",
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    });
    /////////////////////////////////////patient_visit///////////////////////////////////////
    db.patient.hasMany(db.patient_visit, { foreignKey: 'patientId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.patient_visit.belongsTo(db.patient, { foreignKey: 'patientId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    // db.doctor.hasMany(db.patient_visit, { foreignKey: 'doctorId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    // db.patient_visit.belongsTo(db.doctor, { foreignKey: 'doctorId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    db.appointment.hasOne(db.patient_visit, { foreignKey: 'appointmentId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.patient_visit.belongsTo(db.appointment, { foreignKey: 'appointmentId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    db.prescription.hasMany(db.patient_visit, { foreignKey: 'prescriptionId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.patient_visit.belongsTo(db.prescription, { foreignKey: 'prescriptionId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    /////////////////////////////////////refferal_patient///////////////////////////////////////
    db.patient.hasMany(db.referral, { foreignKey: 'patientId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    db.referral.belongsTo(db.patient, { foreignKey: 'patientId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

    db.doctor.hasMany(db.referral, {
        foreignKey: 'referringDoctorId',
        as: 'referredPatients',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    });

    db.referral.belongsTo(db.doctor, {
        foreignKey: 'referringDoctorId',
        as: 'referringDoctor',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    });

    db.doctor.hasMany(db.referral, {
        foreignKey: 'referredToDoctorId',
        as: 'receivedReferrals',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    });

    db.referral.belongsTo(db.doctor, {
        foreignKey: 'referredToDoctorId',
        as: 'referredToDoctor',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    });

    // Department has many Staff
    db.department.hasMany(db.staff, {
        foreignKey: 'departmentId',
        as: 'staffMembers',
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    });

    // Staff belongs to Department
    db.staff.belongsTo(db.department, {
        foreignKey: 'departmentId',
        as: 'department',
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    });
    // Staff has many Payroll entries
    db.staff.hasMany(db.payroll, {
        foreignKey: 'staffId',
        as: 'payrolls',
        onDelete: 'CASCADE',  // if staff is deleted, delete their payrolls
        onUpdate: 'CASCADE'
    });

    // Payroll belongs to one Staff
    db.payroll.belongsTo(db.staff, {
        foreignKey: 'staffId',
        as: 'staff',
        onDelete: 'SET NULL',  // or CASCADE, depending on your business logic
        onUpdate: 'CASCADE'
    });

    // Staff has many Attendance records
    db.staff.hasMany(db.attendance, {
        foreignKey: 'staffId',
        as: 'attendances',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    });

    // Each Attendance belongs to one Staff member
    db.attendance.belongsTo(db.staff, {
        foreignKey: 'staffId',
        as: 'staff',
        onDelete: 'SET NULL',  // Optional: You can use 'CASCADE' if you want to delete attendance on staff delete
        onUpdate: 'CASCADE'
    });

    // FROM user → as fromUser
db.user.hasMany(db.handoff, { foreignKey: "fromUserId", as: "fromUserHandoffs", onDelete: "CASCADE", onUpdate: "CASCADE" });
db.handoff.belongsTo(db.user, { foreignKey: "fromUserId", as: "fromUser", onDelete: "CASCADE", onUpdate: "CASCADE" });

// TO user → as toUser
db.user.hasMany(db.handoff, { foreignKey: "toUserId", as: "toUserHandoffs", onDelete: "CASCADE", onUpdate: "CASCADE" });
db.handoff.belongsTo(db.user, { foreignKey: "toUserId", as: "toUser", onDelete: "CASCADE", onUpdate: "CASCADE" });

// PATIENT
db.patient.hasMany(db.handoff, { foreignKey: "patientId", onDelete: "CASCADE", onUpdate: "CASCADE" });
db.handoff.belongsTo(db.patient, { foreignKey: "patientId", onDelete: "CASCADE", onUpdate: "CASCADE" });

db.patient.hasMany(db.bill, {
  foreignKey: "patientId",
  onDelete: "CASCADE",
  onUpdate: "CASCADE"
});

db.bill.belongsTo(db.patient, {
  foreignKey: "patientId",
  onDelete: "CASCADE",
  onUpdate: "CASCADE"
});

};
