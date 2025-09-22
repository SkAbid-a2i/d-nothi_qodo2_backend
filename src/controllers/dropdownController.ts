import { Request, Response } from 'express';
import { Dropdown } from '../models/Dropdown';

// Get all dropdowns
export const getAllDropdowns = async (req: Request, res: Response): Promise<Response> => {
  try {
    const dropdowns = await Dropdown.findAll({
      include: [{ model: Dropdown, as: 'parent' }],
      order: [['name', 'ASC'], ['sortOrder', 'ASC']]
    });
    return res.json(dropdowns);
  } catch (error) {
    console.error('Error fetching dropdowns:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get dropdown by ID
export const getDropdownById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const dropdown = await Dropdown.findByPk(id, {
      include: [{ model: Dropdown, as: 'parent' }]
    });

    if (!dropdown) {
      return res.status(404).json({ message: 'Dropdown not found' });
    }

    return res.json(dropdown);
  } catch (error) {
    console.error('Error fetching dropdown:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Create dropdown
export const createDropdown = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { name, value, label, parentId, isActive, sortOrder } = req.body;

    // Create dropdown
    const dropdown = await Dropdown.create({
      name,
      value,
      label,
      parentId,
      isActive: isActive !== undefined ? isActive : true,
      sortOrder: sortOrder || 0
    });

    // Fetch dropdown with parent
    const dropdownWithParent = await Dropdown.findByPk(dropdown.id, {
      include: [{ model: Dropdown, as: 'parent' }]
    });

    return res.status(201).json(dropdownWithParent);
  } catch (error) {
    console.error('Error creating dropdown:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Update dropdown
export const updateDropdown = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const { name, value, label, parentId, isActive, sortOrder } = req.body;

    // Find dropdown
    const dropdown = await Dropdown.findByPk(id);
    if (!dropdown) {
      return res.status(404).json({ message: 'Dropdown not found' });
    }

    // Update dropdown
    const updatedDropdown = await dropdown.update({
      name,
      value,
      label,
      parentId,
      isActive,
      sortOrder
    });

    // Fetch dropdown with parent
    const dropdownWithParent = await Dropdown.findByPk(updatedDropdown.id, {
      include: [{ model: Dropdown, as: 'parent' }]
    });

    return res.json(dropdownWithParent);
  } catch (error) {
    console.error('Error updating dropdown:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete dropdown
export const deleteDropdown = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    // Find dropdown
    const dropdown = await Dropdown.findByPk(id);
    if (!dropdown) {
      return res.status(404).json({ message: 'Dropdown not found' });
    }

    // Check if dropdown has children
    const children = await Dropdown.count({ where: { parentId: id } });
    if (children > 0) {
      return res.status(400).json({ message: 'Cannot delete dropdown with children' });
    }

    // Delete dropdown
    await dropdown.destroy();

    return res.json({ message: 'Dropdown deleted successfully' });
  } catch (error) {
    console.error('Error deleting dropdown:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get dropdowns by name
export const getDropdownsByName = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { name } = req.params;
    const { parentId } = req.query;
    const whereClause: any = { name, isActive: true };
    
    if (parentId) {
      whereClause.parentId = parentId;
    }

    const dropdowns = await Dropdown.findAll({
      where: whereClause,
      order: [['label', 'ASC']]
    });

    return res.json(dropdowns);
  } catch (error) {
    console.error('Error fetching dropdowns by name:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};