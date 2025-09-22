"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDropdownsByName = exports.deleteDropdown = exports.updateDropdown = exports.createDropdown = exports.getDropdownById = exports.getAllDropdowns = void 0;
const Dropdown_1 = require("../models/Dropdown");
const getAllDropdowns = async (req, res) => {
    try {
        const dropdowns = await Dropdown_1.Dropdown.findAll({
            include: [{ model: Dropdown_1.Dropdown, as: 'parent' }],
            order: [['name', 'ASC'], ['sortOrder', 'ASC']]
        });
        return res.json(dropdowns);
    }
    catch (error) {
        console.error('Error fetching dropdowns:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getAllDropdowns = getAllDropdowns;
const getDropdownById = async (req, res) => {
    try {
        const { id } = req.params;
        const dropdown = await Dropdown_1.Dropdown.findByPk(id, {
            include: [{ model: Dropdown_1.Dropdown, as: 'parent' }]
        });
        if (!dropdown) {
            return res.status(404).json({ message: 'Dropdown not found' });
        }
        return res.json(dropdown);
    }
    catch (error) {
        console.error('Error fetching dropdown:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getDropdownById = getDropdownById;
const createDropdown = async (req, res) => {
    try {
        const { name, value, label, parentId, isActive, sortOrder } = req.body;
        const dropdown = await Dropdown_1.Dropdown.create({
            name,
            value,
            label,
            parentId,
            isActive: isActive !== undefined ? isActive : true,
            sortOrder: sortOrder || 0
        });
        const dropdownWithParent = await Dropdown_1.Dropdown.findByPk(dropdown.id, {
            include: [{ model: Dropdown_1.Dropdown, as: 'parent' }]
        });
        return res.status(201).json(dropdownWithParent);
    }
    catch (error) {
        console.error('Error creating dropdown:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.createDropdown = createDropdown;
const updateDropdown = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, value, label, parentId, isActive, sortOrder } = req.body;
        const dropdown = await Dropdown_1.Dropdown.findByPk(id);
        if (!dropdown) {
            return res.status(404).json({ message: 'Dropdown not found' });
        }
        const updatedDropdown = await dropdown.update({
            name,
            value,
            label,
            parentId,
            isActive,
            sortOrder
        });
        const dropdownWithParent = await Dropdown_1.Dropdown.findByPk(updatedDropdown.id, {
            include: [{ model: Dropdown_1.Dropdown, as: 'parent' }]
        });
        return res.json(dropdownWithParent);
    }
    catch (error) {
        console.error('Error updating dropdown:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.updateDropdown = updateDropdown;
const deleteDropdown = async (req, res) => {
    try {
        const { id } = req.params;
        const dropdown = await Dropdown_1.Dropdown.findByPk(id);
        if (!dropdown) {
            return res.status(404).json({ message: 'Dropdown not found' });
        }
        const children = await Dropdown_1.Dropdown.count({ where: { parentId: id } });
        if (children > 0) {
            return res.status(400).json({ message: 'Cannot delete dropdown with children' });
        }
        await dropdown.destroy();
        return res.json({ message: 'Dropdown deleted successfully' });
    }
    catch (error) {
        console.error('Error deleting dropdown:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.deleteDropdown = deleteDropdown;
const getDropdownsByName = async (req, res) => {
    try {
        const { name } = req.params;
        const { parentId } = req.query;
        const whereClause = { name, isActive: true };
        if (parentId) {
            whereClause.parentId = parentId;
        }
        const dropdowns = await Dropdown_1.Dropdown.findAll({
            where: whereClause,
            order: [['label', 'ASC']]
        });
        return res.json(dropdowns);
    }
    catch (error) {
        console.error('Error fetching dropdowns by name:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getDropdownsByName = getDropdownsByName;
//# sourceMappingURL=dropdownController.js.map