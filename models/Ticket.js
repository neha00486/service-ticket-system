const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    return sequelize.define('Ticket', {
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM('Open', 'In Progress', 'Resolved'),
            defaultValue: 'Open'
        },
        priority: {
            type: DataTypes.ENUM('Low', 'Medium', 'High'),
            defaultValue: 'Low'
        }
    });
};
