module.exports = (sequelize, DataTypes) => {
    const hospital = sequelize.define('hospital', {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        location: {
            type: DataTypes.STRING,
            allowNull: false
        },
        contactNumber: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                isEmail: true
            }
        },
        website: {
            type: DataTypes.STRING,
            allowNull: true
        },
        establishedYear: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        hospitalType: {
            type: DataTypes.STRING,
            allowNull: false
        },
        capacity: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        departmentCount: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        status: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: 'active'
        },
        totalDoctor: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        specializations: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        userId:{
            type: DataTypes.BIGINT,

        },
        fhirOrganizationId: {
            type: DataTypes.STRING,
            allowNull: true // or false if mandatory
        }
        
    }, {
        timestamps: true
    });

    return hospital;
};
