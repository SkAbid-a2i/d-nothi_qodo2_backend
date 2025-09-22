"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectLeave = exports.approveLeave = exports.getMyLeaves = exports.deleteLeave = exports.updateLeave = exports.createLeave = exports.getLeaveById = exports.getAllLeaves = void 0;
const Leave_1 = require("../models/Leave");
const User_1 = require("../models/User");
const getAllLeaves = async (req, res) => {
    try {
        const leaves = await Leave_1.Leave.findAll({
            include: [
                { model: User_1.User, as: 'user', attributes: ['firstName', 'lastName'] },
                { model: User_1.User, as: 'approver', attributes: ['firstName', 'lastName'] }
            ],
            order: [['createdAt', 'DESC']]
        });
        return res.json(leaves);
    }
    catch (error) {
        console.error('Error fetching leaves:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getAllLeaves = getAllLeaves;
const getLeaveById = async (req, res) => {
    try {
        const { id } = req.params;
        const leave = await Leave_1.Leave.findByPk(id, {
            include: [
                { model: User_1.User, as: 'user', attributes: ['firstName', 'lastName'] },
                { model: User_1.User, as: 'approver', attributes: ['firstName', 'lastName'] }
            ]
        });
        if (!leave) {
            return res.status(404).json({ message: 'Leave not found' });
        }
        return res.json(leave);
    }
    catch (error) {
        console.error('Error fetching leave:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getLeaveById = getLeaveById;
const createLeave = async (req, res) => {
    try {
        const { startDate, endDate, reason } = req.body;
        const userId = req.user.id;
        if (new Date(startDate) >= new Date(endDate)) {
            return res.status(400).json({ message: 'End date must be after start date' });
        }
        const leave = await Leave_1.Leave.create({
            userId,
            startDate,
            endDate,
            reason,
            status: 'pending'
        });
        const leaveWithUser = await Leave_1.Leave.findByPk(leave.id, {
            include: [
                { model: User_1.User, as: 'user', attributes: ['firstName', 'lastName'] }
            ]
        });
        return res.status(201).json(leaveWithUser);
    }
    catch (error) {
        console.error('Error creating leave:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.createLeave = createLeave;
const updateLeave = async (req, res) => {
    try {
        const { id } = req.params;
        const { startDate, endDate, reason } = req.body;
        const userId = req.user.id;
        const leave = await Leave_1.Leave.findByPk(id);
        if (!leave) {
            return res.status(404).json({ message: 'Leave not found' });
        }
        if (leave.userId !== userId) {
            return res.status(403).json({ message: 'Not authorized to update this leave' });
        }
        if (leave.status !== 'pending') {
            return res.status(400).json({ message: 'Cannot update leave that is not pending' });
        }
        if (new Date(startDate) >= new Date(endDate)) {
            return res.status(400).json({ message: 'End date must be after start date' });
        }
        const updatedLeave = await leave.update({
            startDate,
            endDate,
            reason
        });
        const leaveWithUser = await Leave_1.Leave.findByPk(updatedLeave.id, {
            include: [
                { model: User_1.User, as: 'user', attributes: ['firstName', 'lastName'] }
            ]
        });
        return res.json(leaveWithUser);
    }
    catch (error) {
        console.error('Error updating leave:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.updateLeave = updateLeave;
const deleteLeave = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        const leave = await Leave_1.Leave.findByPk(id);
        if (!leave) {
            return res.status(404).json({ message: 'Leave not found' });
        }
        if (leave.userId !== userId) {
            return res.status(403).json({ message: 'Not authorized to delete this leave' });
        }
        if (leave.status !== 'pending') {
            return res.status(400).json({ message: 'Cannot delete leave that is not pending' });
        }
        await leave.destroy();
        return res.json({ message: 'Leave deleted successfully' });
    }
    catch (error) {
        console.error('Error deleting leave:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.deleteLeave = deleteLeave;
const getMyLeaves = async (req, res) => {
    try {
        const userId = req.user.id;
        const leaves = await Leave_1.Leave.findAll({
            where: { userId },
            include: [
                { model: User_1.User, as: 'user', attributes: ['firstName', 'lastName'] },
                { model: User_1.User, as: 'approver', attributes: ['firstName', 'lastName'] }
            ],
            order: [['createdAt', 'DESC']]
        });
        return res.json(leaves);
    }
    catch (error) {
        console.error('Error fetching my leaves:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getMyLeaves = getMyLeaves;
const approveLeave = async (req, res) => {
    try {
        const { id } = req.params;
        const approverId = req.user.id;
        const leave = await Leave_1.Leave.findByPk(id);
        if (!leave) {
            return res.status(404).json({ message: 'Leave not found' });
        }
        if (leave.status !== 'pending') {
            return res.status(400).json({ message: 'Leave is not pending' });
        }
        const updatedLeave = await leave.update({
            status: 'approved',
            approvedById: approverId,
            approvedAt: new Date()
        });
        const leaveWithUsers = await Leave_1.Leave.findByPk(updatedLeave.id, {
            include: [
                { model: User_1.User, as: 'user', attributes: ['firstName', 'lastName'] },
                { model: User_1.User, as: 'approver', attributes: ['firstName', 'lastName'] }
            ]
        });
        return res.json(leaveWithUsers);
    }
    catch (error) {
        console.error('Error approving leave:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.approveLeave = approveLeave;
const rejectLeave = async (req, res) => {
    try {
        const { id } = req.params;
        const { rejectionReason } = req.body;
        const rejecterId = req.user.id;
        const leave = await Leave_1.Leave.findByPk(id);
        if (!leave) {
            return res.status(404).json({ message: 'Leave not found' });
        }
        if (leave.status !== 'pending') {
            return res.status(400).json({ message: 'Leave is not pending' });
        }
        const updatedLeave = await leave.update({
            status: 'rejected',
            approvedById: rejecterId,
            approvedAt: new Date(),
            rejectionReason
        });
        const leaveWithUsers = await Leave_1.Leave.findByPk(updatedLeave.id, {
            include: [
                { model: User_1.User, as: 'user', attributes: ['firstName', 'lastName'] },
                { model: User_1.User, as: 'approver', attributes: ['firstName', 'lastName'] }
            ]
        });
        return res.json(leaveWithUsers);
    }
    catch (error) {
        console.error('Error rejecting leave:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.rejectLeave = rejectLeave;
//# sourceMappingURL=leaveController.js.map