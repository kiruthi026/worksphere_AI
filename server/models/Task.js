const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Task = sequelize.define('Task', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    priority: {
        type: DataTypes.ENUM('High', 'Medium', 'Low'),
        allowNull: false,
        defaultValue: 'Medium'
    },
    status: {
        type: DataTypes.ENUM('To Do', 'In Progress', 'Review', 'Completed'),
        allowNull: false,
        defaultValue: 'To Do'
    },
    dueDate: {
        type: DataTypes.DATE,
        allowNull: true
    },
    assignee: {
        type: DataTypes.STRING,
        allowNull: true
    },
    tags: {
        type: DataTypes.JSON,
        allowNull: true,
        defaultValue: []
    },
    subtasks: {
        type: DataTypes.JSON,
        allowNull: true,
        defaultValue: []
    },
    attachments: {
        type: DataTypes.JSON,
        allowNull: true,
        defaultValue: []
    },
    links: {
        type: DataTypes.JSON,
        allowNull: true,
        defaultValue: []
    },
    comments: {
        type: DataTypes.JSON,
        allowNull: true,
        defaultValue: []
    },
    taggedMembers: {
        type: DataTypes.JSON,
        allowNull: true,
        defaultValue: []
    },
    recurrence: {
        type: DataTypes.ENUM('None', 'Daily', 'Weekly', 'Monthly'),
        allowNull: false,
        defaultValue: 'None'
    },
    reminder: {
        type: DataTypes.STRING,
        allowNull: true
    },
    visibility: {
        type: DataTypes.ENUM('public', 'team', 'private'),
        allowNull: false,
        defaultValue: 'public'
    },
    autoAssign: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    notifications: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    createdBy: {
        type: DataTypes.STRING,
        allowNull: true
    },
    projectId: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
}, {
    timestamps: true
});

module.exports = Task;
