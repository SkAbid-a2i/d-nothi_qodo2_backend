import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { User } from '../models/User';

const SALT_ROUNDS = 12;

// Get all users
export const getAllUsers = async (req: Request, res: Response): Promise<Response> => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] }, // Exclude password from response
      order: [['createdAt', 'DESC']]
    });
    return res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get user by ID
export const getUserById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id, {
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Create user
export const createUser = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { firstName, lastName, email, password, role, officeId, teamId, isActive, storageQuota } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Create user
    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      role,
      officeId,
      teamId,
      isActive: isActive !== undefined ? isActive : true,
      storageQuota: storageQuota || 500,
      usedStorage: 0 // Initialize used storage to 0
    });

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user.toJSON();

    return res.status(201).json(userWithoutPassword);
  } catch (error) {
    console.error('Error creating user:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Update user
export const updateUser = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const { firstName, lastName, email, role, officeId, teamId, isActive, storageQuota } = req.body;

    // Find user
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if email is being changed and if it already exists
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ message: 'User with this email already exists' });
      }
    }

    // Update user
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

    // Remove password from response
    const { password: _, ...userWithoutPassword } = updatedUser.toJSON();

    return res.json(userWithoutPassword);
  } catch (error) {
    console.error('Error updating user:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete user
export const deleteUser = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    // Find user
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete user
    await user.destroy();

    return res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get user profile
export const getProfile = async (req: Request, res: Response): Promise<Response> => {
  try {
    const user = (req as any).user;
    const { password: _, ...userWithoutPassword } = user.toJSON();
    return res.json(userWithoutPassword);
  } catch (error) {
    console.error('Error fetching profile:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Update user profile
export const updateProfile = async (req: Request, res: Response): Promise<Response> => {
  try {
    const user = (req as any).user;
    const { firstName, lastName, email } = req.body;

    // Check if email is being changed and if it already exists
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ message: 'User with this email already exists' });
      }
    }

    // Update user
    const updatedUser = await user.update({
      firstName,
      lastName,
      email
    });

    // Remove password from response
    const { password: _, ...userWithoutPassword } = updatedUser.toJSON();

    return res.json(userWithoutPassword);
  } catch (error) {
    console.error('Error updating profile:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};