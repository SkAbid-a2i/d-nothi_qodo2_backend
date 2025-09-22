"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTeamTasks = exports.getMyTasks = exports.deleteTask = exports.updateTask = exports.createTask = exports.getTaskById = exports.getAllTasks = void 0;
const Task_1 = require("../models/Task");
const User_1 = require("../models/User");
const Dropdown_1 = require("../models/Dropdown");
const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task_1.Task.findAll({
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
        console.error('Error fetching tasks:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getAllTasks = getAllTasks;
const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task_1.Task.findByPk(id, {
            include: [
                { model: User_1.User, as: 'assignedTo', attributes: ['firstName', 'lastName'] },
                { model: User_1.User, as: 'assignedBy', attributes: ['firstName', 'lastName'] },
                { model: Dropdown_1.Dropdown, as: 'category' },
                { model: Dropdown_1.Dropdown, as: 'service' }
            ]
        });
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        return res.json(task);
    }
    catch (error) {
        console.error('Error fetching task:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getTaskById = getTaskById;
const createTask = async (req, res) => {
    try {
        const { title, description, categoryId, serviceId, assignedToId, dueDate, priority } = req.body;
        const assignedById = req.user.id;
        const task = await Task_1.Task.create({
            title,
            description,
            categoryId,
            serviceId,
            assignedToId,
            assignedById,
            dueDate,
            priority: priority || 'medium',
            status: 'pending'
        });
        const taskWithAssociations = await Task_1.Task.findByPk(task.id, {
            include: [
                { model: User_1.User, as: 'assignedTo', attributes: ['firstName', 'lastName'] },
                { model: User_1.User, as: 'assignedBy', attributes: ['firstName', 'lastName'] },
                { model: Dropdown_1.Dropdown, as: 'category' },
                { model: Dropdown_1.Dropdown, as: 'service' }
            ]
        });
        return res.status(201).json(taskWithAssociations);
    }
    catch (error) {
        console.error('Error creating task:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.createTask = createTask;
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, categoryId, serviceId, assignedToId, status, dueDate, priority } = req.body;
        const task = await Task_1.Task.findByPk(id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        const updatedTask = await task.update({
            title,
            description,
            categoryId,
            serviceId,
            assignedToId,
            status,
            dueDate,
            priority
        });
        if (status === 'completed' && !task.completedAt) {
            await updatedTask.update({ completedAt: new Date() });
        }
        const taskWithAssociations = await Task_1.Task.findByPk(updatedTask.id, {
            include: [
                { model: User_1.User, as: 'assignedTo', attributes: ['firstName', 'lastName'] },
                { model: User_1.User, as: 'assignedBy', attributes: ['firstName', 'lastName'] },
                { model: Dropdown_1.Dropdown, as: 'category' },
                { model: Dropdown_1.Dropdown, as: 'service' }
            ]
        });
        return res.json(taskWithAssociations);
    }
    catch (error) {
        console.error('Error updating task:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.updateTask = updateTask;
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task_1.Task.findByPk(id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        await task.destroy();
        return res.json({ message: 'Task deleted successfully' });
    }
    catch (error) {
        console.error('Error deleting task:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.deleteTask = deleteTask;
const getMyTasks = async (req, res) => {
    try {
        const userId = req.user.id;
        const tasks = await Task_1.Task.findAll({
            where: { assignedToId: userId },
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
        console.error('Error fetching my tasks:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getMyTasks = getMyTasks;
const getTeamTasks = async (req, res) => {
    try {
        const user = req.user;
        const tasks = await Task_1.Task.findAll({
            where: {
                '$assignedTo.teamId$': user.teamId
            },
            include: [
                { model: User_1.User, as: 'assignedTo', attributes: ['firstName', 'lastName', 'teamId'] },
                { model: User_1.User, as: 'assignedBy', attributes: ['firstName', 'lastName'] },
                { model: Dropdown_1.Dropdown, as: 'category' },
                { model: Dropdown_1.Dropdown, as: 'service' }
            ],
            order: [['createdAt', 'DESC']]
        });
        return res.json(tasks);
    }
    catch (error) {
        console.error('Error fetching team tasks:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getTeamTasks = getTeamTasks;
//# sourceMappingURL=taskController.js.map