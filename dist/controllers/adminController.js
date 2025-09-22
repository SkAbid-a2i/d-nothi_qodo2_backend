"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSystemSettings = exports.getSystemStats = exports.getAuditLogs = void 0;
const AuditLog_1 = require("../models/AuditLog");
const User_1 = require("../models/User");
const Task_1 = require("../models/Task");
const Leave_1 = require("../models/Leave");
const getAuditLogs = async (req, res) => {
    try {
        const { page = 1, limit = 20 } = req.query;
        const offset = (Number(page) - 1) * Number(limit);
        const { count, rows } = await AuditLog_1.AuditLog.findAndCountAll({
            include: [{ model: User_1.User, as: 'user', attributes: ['firstName', 'lastName'] }],
            order: [['createdAt', 'DESC']],
            limit: Number(limit),
            offset
        });
        return res.json({
            logs: rows,
            totalPages: Math.ceil(count / Number(limit)),
            currentPage: Number(page)
        });
    }
    catch (error) {
        console.error('Error fetching audit logs:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getAuditLogs = getAuditLogs;
const getSystemStats = async (req, res) => {
    try {
        const totalUsers = await User_1.User.count();
        const activeUsers = await User_1.User.count({ where: { isActive: true } });
        const totalTasks = await Task_1.Task.count();
        const pendingTasks = await Task_1.Task.count({ where: { status: 'pending' } });
        const inProgressTasks = await Task_1.Task.count({ where: { status: 'in-progress' } });
        const completedTasks = await Task_1.Task.count({ where: { status: 'completed' } });
        const totalLeaves = await Leave_1.Leave.count();
        const pendingLeaves = await Leave_1.Leave.count({ where: { status: 'pending' } });
        const approvedLeaves = await Leave_1.Leave.count({ where: { status: 'approved' } });
        const rejectedLeaves = await Leave_1.Leave.count({ where: { status: 'rejected' } });
        return res.json({
            users: {
                total: totalUsers,
                active: activeUsers
            },
            tasks: {
                total: totalTasks,
                pending: pendingTasks,
                inProgress: inProgressTasks,
                completed: completedTasks
            },
            leaves: {
                total: totalLeaves,
                pending: pendingLeaves,
                approved: approvedLeaves,
                rejected: rejectedLeaves
            }
        });
    }
    catch (error) {
        console.error('Error fetching system stats:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getSystemStats = getSystemStats;
const updateSystemSettings = async (req, res) => {
    try {
        return res.json({ message: 'System settings updated successfully' });
    }
    catch (error) {
        console.error('Error updating system settings:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.updateSystemSettings = updateSystemSettings;
//# sourceMappingURL=adminController.js.map