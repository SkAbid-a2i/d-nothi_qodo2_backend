"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProfile = exports.getProfile = exports.deleteUser = exports.updateUser = exports.createUser = exports.getUserById = exports.getAllUsers = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const User_1 = require("../models/User");
const SALT_ROUNDS = 12;
const getAllUsers = async (req, res) => {
    try {
        const users = await User_1.User.findAll({
            attributes: { exclude: ['password'] },
            order: [['createdAt', 'DESC']]
        });
        return res.json(users);
    }
    catch (error) {
        console.error('Error fetching users:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getAllUsers = getAllUsers;
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User_1.User.findByPk(id, {
            attributes: { exclude: ['password'] }
        });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.json(user);
    }
    catch (error) {
        console.error('Error fetching user:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getUserById = getUserById;
const createUser = async (req, res) => {
    try {
        const { firstName, lastName, email, password, role, officeId, teamId, isActive, storageQuota } = req.body;
        const existingUser = await User_1.User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'User with this email already exists' });
        }
        const hashedPassword = await bcrypt_1.default.hash(password, SALT_ROUNDS);
        const user = await User_1.User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            role,
            officeId,
            teamId,
            isActive: isActive !== undefined ? isActive : true,
            storageQuota: storageQuota || 500,
            usedStorage: 0
        });
        const { password: _, ...userWithoutPassword } = user.toJSON();
        return res.status(201).json(userWithoutPassword);
    }
    catch (error) {
        console.error('Error creating user:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.createUser = createUser;
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { firstName, lastName, email, role, officeId, teamId, isActive, storageQuota } = req.body;
        const user = await User_1.User.findByPk(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        if (email && email !== user.email) {
            const existingUser = await User_1.User.findOne({ where: { email } });
            if (existingUser) {
                return res.status(400).json({ message: 'User with this email already exists' });
            }
        }
        const updatedUser = await user.update({
            firstName,
            lastName,
            email,
            role,
            officeId,
            teamId,
            isActive,
            storageQuota
        });
        const { password: _, ...userWithoutPassword } = updatedUser.toJSON();
        return res.json(userWithoutPassword);
    }
    catch (error) {
        console.error('Error updating user:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.updateUser = updateUser;
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User_1.User.findByPk(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        await user.destroy();
        return res.json({ message: 'User deleted successfully' });
    }
    catch (error) {
        console.error('Error deleting user:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.deleteUser = deleteUser;
const getProfile = async (req, res) => {
    try {
        const user = req.user;
        const { password: _, ...userWithoutPassword } = user.toJSON();
        return res.json(userWithoutPassword);
    }
    catch (error) {
        console.error('Error fetching profile:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getProfile = getProfile;
const updateProfile = async (req, res) => {
    try {
        const user = req.user;
        const { firstName, lastName, email } = req.body;
        if (email && email !== user.email) {
            const existingUser = await User_1.User.findOne({ where: { email } });
            if (existingUser) {
                return res.status(400).json({ message: 'User with this email already exists' });
            }
        }
        const updatedUser = await user.update({
            firstName,
            lastName,
            email
        });
        const { password: _, ...userWithoutPassword } = updatedUser.toJSON();
        return res.json(userWithoutPassword);
    }
    catch (error) {
        console.error('Error updating profile:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.updateProfile = updateProfile;
//# sourceMappingURL=userController.js.map