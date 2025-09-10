module.exports = (sequelize, DataTypes) => {
    const patient = sequelize.define('patient', {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        fullName: {
            type: DataTypes.STRING,
        },
        dob: {
            type: DataTypes.DATE,
        },
        gender: {
            type: DataTypes.ENUM,
            values: ['male', 'female', 'other'],
        },
        age:{
            type: DataTypes.STRING,

        },
        contact: {
            type: DataTypes.STRING,
        },
        emergencyContact: {
            type: DataTypes.STRING,
        },
        adharNo: {
            type: DataTypes.STRING,
        },
        uniqueHealthId: {
            type: DataTypes.STRING,
        },
        disease: {
            type: DataTypes.STRING,
        },
        pastMedicalHistory: {
            type: DataTypes.TEXT,
        },
        pastSurgicalHistory: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        socialHistory: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        medications: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        labs: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        imaging: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        allergies: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        previousMedicalDocuments: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        insuranceProvider: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        insuranceIdNumber: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        billingPreference: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        userId: {
            type: DataTypes.BIGINT,
        },
        patientId:{
            type: DataTypes.BIGINT,

        },
        createdBy:{
            type: DataTypes.BIGINT,

        },
        pharmacyName: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        pharmacistName: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        currentMedications: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        pharmacyAddress: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        pharmacyEmail: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        pharmacyAllergies: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        refillReminderDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        pharmacyPhoneNumber: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        prescriptionDetails: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        preferredPharmacy: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        labName: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        labTechnicianName: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        testDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        labAddress: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        labEmail: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        testResults: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        nextLabVisitDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        labContactNumber: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        testType: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        docterNotes: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        fhirId: {
            type: DataTypes.STRING,
            allowNull: true
        },
        hospitalId:{
            type:DataTypes.BIGINT
        }
          
    });

    return patient;
};
