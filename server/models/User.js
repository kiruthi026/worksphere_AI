const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    location: {
        type: DataTypes.STRING,
        allowNull: false
    },
    phoneNumber: {
        type: DataTypes.STRING,
        defaultValue: '+1 (555) 123-4567'
    },
    timeZone: {
        type: DataTypes.STRING,
        defaultValue: 'PST (UTC-8)'
    },
    language: {
        type: DataTypes.STRING,
        defaultValue: 'English (US)'
    },
    department: {
        type: DataTypes.STRING,
        defaultValue: 'Product Development'
    },
    employeeId: {
        type: DataTypes.STRING,
        defaultValue: 'TF-2847'
    },
    joinDate: {
        type: DataTypes.STRING,
        defaultValue: 'January 15, 2022'
    },
    manager: {
        type: DataTypes.STRING,
        defaultValue: 'Sarah Johnson'
    },
    workHours: {
        type: DataTypes.STRING,
        defaultValue: '9:00 AM - 6:00 PM'
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    photo: {
        type: DataTypes.STRING,
        defaultValue: null
    }
});

module.exports = User;
