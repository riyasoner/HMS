module.exports = (sequelize, DataTypes) => {
    const note = sequelize.define('note', {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        title: {
            type: DataTypes.TEXT,
        },
        description: {
            type: DataTypes.TEXT,
        },
        type: {
            type: DataTypes.STRING,
        },
        createdBy: {
            type: DataTypes.BIGINT,
        },
        patientId: {
            type: DataTypes.BIGINT,
        },
        status: {
            type: DataTypes.STRING,
            defaultValue: "note"
        }
    });

    return note;
};
