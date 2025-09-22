import { Request, Response } from 'express';
import { AuditLog } from '../models/AuditLog';
import { User } from '../models/User';
import { Task } from '../models/Task';
import { Leave } from '../models/Leave';

// Get audit logs
export const getAuditLogs = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    const { count, rows } = await AuditLog.findAndCountAll({
      include: [{ model: User, as: 'user', attributes: ['firstName', 'lastName'] }],
      order: [['createdAt', 'DESC']],
      limit: Number(limit),
      offset
    });

    return res.json({
      logs: rows,
      totalPages: Math.ceil(count / Number(limit)),
      currentPage: Number(page)
    });
  } catch (error) {
    console.error('Error fetching audit logs:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get system stats
export const getSystemStats = async (req: Request, res: Response): Promise<Response> => {
  try {
    // User stats
    const totalUsers = await User.count();
    const activeUsers = await User.count({ where: { isActive: true } });
    
    // Task stats
    const totalTasks = await Task.count();
    const pendingTasks = await Task.count({ where: { status: 'pending' } });
    const inProgressTasks = await Task.count({ where: { status: 'in-progress' } });
    const completedTasks = await Task.count({ where: { status: 'completed' } });
    
    // Leave stats
    const totalLeaves = await Leave.count();
    const pendingLeaves = await Leave.count({ where: { status: 'pending' } });
    const approvedLeaves = await Leave.count({ where: { status: 'approved' } });
    const rejectedLeaves = await Leave.count({ where: { status: 'rejected' } });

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
  } catch (error) {
    console.error('Error fetching system stats:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Update system settings
export const updateSystemSettings = async (req: Request, res: Response): Promise<Response> => {
  try {
    // This would typically update system-wide settings stored in a settings table
    // For now, we'll just return a success message
    return res.json({ message: 'System settings updated successfully' });
  } catch (error) {
    console.error('Error updating system settings:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};