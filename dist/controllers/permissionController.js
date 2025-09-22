"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRolePermissions = exports.setPermission = exports.getPermissions = void 0;
const Permission_1 = require("../models/Permission");
const getPermissions = async (req, res) => {
    try {
        const permissions = await Permission_1.Permission.findAll({
            order: [['roleId', 'ASC'], ['resource', 'ASC'], ['action', 'ASC']]
        });
        return res.json(permissions);
    }
    catch (error) {
        console.error('Error fetching permissions:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getPermissions = getPermissions;
const setPermission = async (req, res) => {
    try {
        const { roleId, resource, action, allowed } = req.body;
        const existingPermission = await Permission_1.Permission.findOne({
            where: { roleId, resource, action }
        });
        let permission;
        if (existingPermission) {
            permission = await existingPermission.update({ allowed });
        }
        else {
            permission = await Permission_1.Permission.create({ roleId, resource, action, allowed });
        }
        return res.json(permission);
    }
    catch (error) {
        console.error('Error setting permission:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.setPermission = setPermission;
const getRolePermissions = async (req, res) => {
    try {
        const { roleId } = req.params;
        const permissions = await Permission_1.Permission.findAll({
            where: { roleId },
            order: [['resource', 'ASC'], ['action', 'ASC']]
        });
        return res.json(permissions);
    }
    catch (error) {
        console.error('Error fetching role permissions:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getRolePermissions = getRolePermissions;
//# sourceMappingURL=permissionController.js.map