"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportLeaveReport = exports.exportTaskReport = exports.getDashboardStats = exports.getLeaveReport = exports.getTaskReport = void 0;
const Task_1 = require("../models/Task");
const Leave_1 = require("../models/Leave");
const User_1 = require("../models/User");
const Dropdown_1 = require("../models/Dropdown");
const sequelize_1 = require("sequelize");
const getTaskReport = async (req, res) => {
    try {
        const { startDate, endDate, userId, status } = req.query;
        const whereClause = {};
        if (startDate || endDate) {
            whereClause.createdAt = {};
            if (startDate) {
                whereClause.createdAt[sequelize_1.Op.gte] = new Date(startDate);
            }
            if (endDate) {
                whereClause.createdAt[sequelize_1.Op.lte] = new Date(endDate);
            }
        }
        if (userId) {
            whereClause.assignedToId = userId;
        }
        if (status) {
            whereClause.status = status;
        }
        const tasks = await Task_1.Task.findAll({
            where: whereClause,
            include: [
                { model: User_1.User, as: 'assignedTo', attributes: ['firstName', 'lastName'] },
                { model: User_1.User, as: 'assignedBy', attributes: ['firstName', 'lastName'] },
                { model: Dropdown_1.Dropdown, as: 'category' },
                { model: Dropdown_1.Dropdown, as: 'service' }
            ],
            order: [['createdAt', 'DESC']]
        });
        return res.json(tasks);
    }
    catch (error) {
        console.error('Error generating task report:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getTaskReport = getTaskReport;
const getLeaveReport = async (req, res) => {
    try {
        const { startDate, endDate, userId, status } = req.query;
        const whereClause = {};
        if (startDate || endDate) {
            whereClause.createdAt = {};
            if (startDate) {
                whereClause.createdAt[sequelize_1.Op.gte] = new Date(startDate);
            }
            if (endDate) {
                whereClause.createdAt[sequelize_1.Op.lte] = new Date(endDate);
            }
        }
        if (userId) {
            whereClause.userId = userId;
        }
        if (status) {
            whereClause.status = status;
        }
        const leaves = await Leave_1.Leave.findAll({
            where: whereClause,
            include: [
                { model: User_1.User, as: 'user', attributes: ['firstName', 'lastName'] },
                { model: User_1.User, as: 'approver', attributes: ['firstName', 'lastName'] }
            ],
            order: [['createdAt', 'DESC']]
        });
        return res.json(leaves);
    }
    catch (error) {
        console.error('Error generating leave report:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getLeaveReport = getLeaveReport;
const getDashboardStats = async (req, res) => {
    try {
        const userId = req.user.id;
        const userRole = req.user.role;
        const myTasksCount = await Task_1.Task.count({
            where: { assignedToId: userId }
        });
        const myPendingTasksCount = await Task_1.Task.count({
            where: {
                assignedToId: userId,
                status: 'pending'
            }
        });
        const myLeavesCount = await Leave_1.Leave.count({
            where: { userId }
        });
        let teamTasksCount = 0;
        let teamPendingTasksCount = 0;
        if (userRole === 'supervisor' || userRole === 'admin' || userRole === 'systemadmin') {
            const user = await User_1.User.findByPk(userId);
            if (user && user.teamId) {
                teamTasksCount = await Task_1.Task.count({
                    where: {
                        '$assignedTo.teamId$': user.teamId
                    },
                    include: [{ model: User_1.User, as: 'assignedTo', attributes: [] }]
                });
                teamPendingTasksCount = await Task_1.Task.count({
                    where: {
                        '$assignedTo.teamId$': user.teamId,
                        status: 'pending'
                    },
                    include: [{ model: User_1.User, as: 'assignedTo', attributes: [] }]
                });
            }
        }
        return res.json({
            myTasks: myTasksCount,
            myPendingTasks: myPendingTasksCount,
            myLeaves: myLeavesCount,
            teamTasks: teamTasksCount,
            teamPendingTasks: teamPendingTasksCount
        });
    }
    catch (error) {
        console.error('Error fetching dashboard stats:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getDashboardStats = getDashboardStats;
const exportTaskReport = async (req, res) => {
    try {
        const { startDate, endDate, userId, status } = req.query;
        const whereClause = {};
        if (startDate || endDate) {
            whereClause.createdAt = {};
            if (startDate) {
                whereClause.createdAt[sequelize_1.Op.gte] = new Date(startDate);
            }
            if (endDate) {
                whereClause.createdAt[sequelize_1.Op.lte] = new Date(endDate);
            }
        }
        if (userId) {
            whereClause.assignedToId = userId;
        }
        if (status) {
            whereClause.status = status;
        }
        const tasks = await Task_1.Task.findAll({
            where: whereClause,
            include: [
                { model: User_1.User, as: 'assignedTo', attributes: ['firstName', 'lastName'] },
                { model: User_1.User, as: 'assignedBy', attributes: ['firstName', 'lastName'] }
            ],
            order: [['createdAt', 'DESC']]
        });
        let csv = 'Title,Description,Category,Service,Assigned To,Assigned By,Status,Priority,Created At,Due Date,Completed At\n';
        tasks.forEach((task) => {
            csv += `"${task.title}","${task.description}","${task.categoryId || ''}","${task.serviceId || ''}","${task.assignedTo?.firstName} ${task.assignedTo?.lastName}","${task.assignedBy?.firstName} ${task.assignedBy?.lastName}","${task.status}","${task.priority}","${task.createdAt?.toISOString()}","${task.dueDate?.toISOString() || ''}","${task.completedAt?.toISOString() || ''}"\n`;
        });
        res.header('Content-Type', 'text/csv');
        res.attachment('task-report.csv');
        return res.send(csv);
    }
    catch (error) {
        console.error('Error exporting task report:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.exportTaskReport = exportTaskReport;
const exportLeaveReport = async (req, res) => {
    try {
        const { startDate, endDate, userId, status } = req.query;
        const whereClause = {};
        if (startDate || endDate) {
            whereClause.createdAt = {};
            if (startDate) {
                whereClause.createdAt[sequelize_1.Op.gte] = new Date(startDate);
            }
            if (endDate) {
                whereClause.createdAt[sequelize_1.Op.lte] = new Date(endDate);
            }
        }
        if (userId) {
            whereClause.userId = userId;
        }
        if (status) {
            whereClause.status = status;
        }
        const leaves = await Leave_1.Leave.findAll({
            where: whereClause,
            include: [
                { model: User_1.User, as: 'user', attributes: ['firstName', 'lastName'] },
                { model: User_1.User, as: 'approver', attributes: ['firstName', 'lastName'] }
            ],
            order: [['createdAt', 'DESC']]
        });
        let csv = 'User,Start Date,End Date,Reason,Status,Approved By,Approved At,Rejection Reason,Created At\n';
        leaves.forEach((leave) => {
            csv += `"${leave.user?.firstName} ${leave.user?.lastName}","${leave.startDate?.toISOString()}","${leave.endDate?.toISOString()}","${leave.reason}","${leave.status}","${leave.approver?.firstName} ${leave.approver?.lastName || ''}","${leave.approvedAt?.toISOString() || ''}","${leave.rejectionReason || ''}","${leave.createdAt?.toISOString()}"\n`;
        });
        res.header('Content-Type', 'text/csv');
        res.attachment('leave-report.csv');
        return res.send(csv);
    }
    catch (error) {
        console.error('Error exporting leave report:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.exportLeaveReport = exportLeaveReport;
//# sourceMappingURL=reportController.js.map