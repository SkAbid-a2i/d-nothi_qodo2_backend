import { Request, Response } from 'express';
import { Permission } from '../models/Permission';

// Get all permissions
export const getPermissions = async (req: Request, res: Response): Promise<Response> => {
  try {
    const permissions = await Permission.findAll({
      order: [['roleId', 'ASC'], ['resource', 'ASC'], ['action', 'ASC']]
    });
    return res.json(permissions);
  } catch (error) {
    console.error('Error fetching permissions:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Set permission
export const setPermission = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { roleId, resource, action, allowed } = req.body;

    // Check if permission already exists
    const existingPermission = await Permission.findOne({
      where: { roleId, resource, action }
    });

    let permission;
    if (existingPermission) {
      // Update existing permission
      permission = await existingPermission.update({ allowed });
    } else {
      // Create new permission
      permission = await Permission.create({ roleId, resource, action, allowed });
    }

    return res.json(permission);
  } catch (error) {
    console.error('Error setting permission:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get permissions for a role
export const getRolePermissions = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { roleId } = req.params;
    const permissions = await Permission.findAll({
      where: { roleId },
      order: [['resource', 'ASC'], ['action', 'ASC']]
    });
    return res.json(permissions);
  } catch (error) {
    console.error('Error fetching role permissions:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};