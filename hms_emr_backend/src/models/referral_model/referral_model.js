module.exports = (sequelize, DataTypes) => {
    const referral = sequelize.define('referral', {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        patientId: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        referringDoctorId: {   
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        referredToDoctorId: {  
            type: DataTypes.BIGINT,
            allowNull: true,   
        },
        externalProvider: { 
            type: DataTypes.STRING,
            allowNull: true,
        },
        reason: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM('pending','approved' , 'rejected', 'completed', 'cancelled'),
            defaultValue: 'pending',
        },
        referralDate: {     
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW, 
        },
        hospitalId:{
            type: DataTypes.BIGINT,

        }
    }, )
    return referral;
};
