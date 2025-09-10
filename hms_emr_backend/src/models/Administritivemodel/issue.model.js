module.exports = (sequelize, DataTypes) => {
    const issue = sequelize.define("issue", {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        issueName: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        issueId: {
            type: DataTypes.STRING,
        },
        reportedBy: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM("Open", "In Progress", "Resolved", "Closed"),
            defaultValue: "Open",
        },
        priority: {
            type: DataTypes.ENUM("Low", "Medium", "High", "Critical"),
            defaultValue: "Medium",
        },
        hospitalId: {
            type: DataTypes.BIGINT,

        }


    });

    return issue;
};
