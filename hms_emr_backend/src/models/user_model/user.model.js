module.exports = (sequelize, DataTypes) => {
    const user = sequelize.define('user', {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true
        },
        firstName: {
            type: DataTypes.STRING,
            allowNull: true
        },
        lastName: {
            type: DataTypes.STRING,
            allowNull: true
        },
        dob: {
            type: DataTypes.STRING,
            allowNull: true

        },
        gender: {
            type: DataTypes.ENUM,
            values: ["male", "female", "other"],
            allowNull: true,
        },
        phoneNo: {
            type: DataTypes.STRING,
            allowNull: true
        },
        country: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        city: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        state: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: true
        },
        userType: {
            type: DataTypes.STRING,
            allowNull: true
        },
        profileImage: {
            type: DataTypes.STRING,
        },
        refreshToken: {
            type: DataTypes.STRING,
            allowNull: true
        },
        refreshTokenExpiration: {
            type: DataTypes.STRING,
            allowNull: true
        },
        resetToken: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        resetTokenExpiry: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        otp: {
            type: DataTypes.STRING,
        },
        otpVerify: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
        isVerify: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },
        hospitalId: {
            type: DataTypes.BIGINT,
            allowNull: true,
        },
        qualification: {
            type: DataTypes.STRING,

        },
        yearsOfExperience: {
            type: DataTypes.STRING,

        }
    });

    return user;
};
