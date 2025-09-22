import { Request, Response } from 'express';
import { Task } from '../models/Task';
import { Leave } from '../models/Leave';
import { User } from '../models/User';
import { Dropdown } from '../models/Dropdown';
import { Op } from 'sequelize';

// Get task report
export const getTaskReport = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { startDate, endDate, userId, status } = req.query;
    const whereClause: any = {};

    // Add date filters
    if (startDate || endDate) {
      whereClause.createdAt = {};
      if (startDate) {
        whereClause.createdAt[Op.gte] = new Date(startDate as string);
      }
      if (endDate) {
        whereClause.createdAt[Op.lte] = new Date(endDate as string);
      }
    }

    // Add user filter
    if (userId) {
      whereClause.assignedToId = userId;
    }

    // Add status filter
    if (status) {
      whereClause.status = status;
    }

    const tasks = await Task.findAll({
      where: whereClause,
      include: [
        { model: User, as: 'assignedTo', attributes: ['firstName', 'lastName'] },
        { model: User, as: 'assignedBy', attributes: ['firstName', 'lastName'] },
        { model: Dropdown, as: 'category' },
        { model: Dropdown, as: 'service' }
      ],
      order: [['createdAt', 'DESC']]
    });

    return res.json(tasks);
  } catch (error) {
    console.error('Error generating task report:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get leave report
export const getLeaveReport = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { startDate, endDate, userId, status } = req.query;
    const whereClause: any = {};

    // Add date filters
    if (startDate || endDate) {
      whereClause.createdAt = {};
      if (startDate) {
        whereClause.createdAt[Op.gte] = new Date(startDate as string);
      }
      if (endDate) {
        whereClause.createdAt[Op.lte] = new Date(endDate as string);
      }
    }

    // Add user filter
    if (userId) {
      whereClause.userId = userId;
    }

    // Add status filter
    if (status) {
      whereClause.status = status;
    }

    const leaves = await Leave.findAll({
      where: whereClause,
      include: [
        { model: User, as: 'user', attributes: ['firstName', 'lastName'] },
        { model: User, as: 'approver', attributes: ['firstName', 'lastName'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    return res.json(leaves);
  } catch (error) {
    console.error('Error generating leave report:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get dashboard stats
export const getDashboardStats = async (req: Request, res: Response): Promise<Response> => {
  try {
    const userId = (req as any).user.id;
    const userRole = (req as any).user.role;

    // My tasks count
    const myTasksCount = await Task.count({
      where: { assignedToId: userId }
    });

    // My pending tasks count
    const myPendingTasksCount = await Task.count({
      where: { 
        assignedToId: userId,
        status: 'pending'
      }
    });

    // My leaves count
    const myLeavesCount = await Leave.count({
      where: { userId }
    });

    // Team tasks count (for supervisors and admins)
    let teamTasksCount = 0;
    let teamPendingTasksCount = 0;
    
    if (userRole === 'supervisor' || userRole === 'admin' || userRole === 'systemadmin') {
      const user = await User.findByPk(userId);
      if (user && user.teamId) {
        teamTasksCount = await Task.count({
          where: { 
            '$assignedTo.teamId$': user.teamId 
          },
          include: [{ model: User, as: 'assignedTo', attributes: [] }]
        });

        teamPendingTasksCount = await Task.count({
          where: { 
            '$assignedTo.teamId$': user.teamId,
            status: 'pending'
          },
          include: [{ model: User, as: 'assignedTo', attributes: [] }]
        });
      }
    }

    return res.json({
      myTasks: myTasksCount,
      myPendingTasks: myPendingTasksCount,
      myLeaves: myLeavesCount,
      teamTasks: teamTasksCount,
      teamPendingTasks: teamPendingTasksCount
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Export task report as CSV
export const exportTaskReport = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { startDate, endDate, userId, status } = req.query;
    const whereClause: any = {};

    // Add date filters
    if (startDate || endDate) {
      whereClause.createdAt = {};
      if (startDate) {
        whereClause.createdAt[Op.gte] = new Date(startDate as string);
      }
      if (endDate) {
        whereClause.createdAt[Op.lte] = new Date(endDate as string);
      }
    }

    // Add user filter
    if (userId) {
      whereClause.assignedToId = userId;
    }

    // Add status filter
    if (status) {
      whereClause.status = status;
    }

    const tasks = await Task.findAll({
      where: whereClause,
      include: [
        { model: User, as: 'assignedTo', attributes: ['firstName', 'lastName'] },
        { model: User, as: 'assignedBy', attributes: ['firstName', 'lastName'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    // Generate CSV
    let csv = 'Title,Description,Category,Service,Assigned To,Assigned By,Status,Priority,Created At,Due Date,Completed At\n';
    tasks.forEach((task: any) => {
      csv += `"${task.title}","${task.description}","${task.categoryId || ''}","${task.serviceId || ''}","${task.assignedTo?.firstName} ${task.assignedTo?.lastName}","${task.assignedBy?.firstName} ${task.assignedBy?.lastName}","${task.status}","${task.priority}","${task.createdAt?.toISOString()}","${task.dueDate?.toISOString() || ''}","${task.completedAt?.toISOString() || ''}"\n`;
    });

    res.header('Content-Type', 'text/csv');
    res.attachment('task-report.csv');
    return res.send(csv);
  } catch (error) {
    console.error('Error exporting task report:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Export leave report as CSV
export const exportLeaveReport = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { startDate, endDate, userId, status } = req.query;
    const whereClause: any = {};

    // Add date filters
    if (startDate || endDate) {
      whereClause.createdAt = {};
      if (startDate) {
        whereClause.createdAt[Op.gte] = new Date(startDate as string);
      }
      if (endDate) {
        whereClause.createdAt[Op.lte] = new Date(endDate as string);
      }
    }

    // Add user filter
    if (userId) {
      whereClause.userId = userId;
    }

    // Add status filter
    if (status) {
      whereClause.status = status;
    }

    const leaves = await Leave.findAll({
      where: whereClause,
      include: [
        { model: User, as: 'user', attributes: ['firstName', 'lastName'] },
        { model: User, as: 'approver', attributes: ['firstName', 'lastName'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    // Generate CSV
    let csv = 'User,Start Date,End Date,Reason,Status,Approved By,Approved At,Rejection Reason,Created At\n';
    leaves.forEach((leave: any) => {
      csv += `"${leave.user?.firstName} ${leave.user?.lastName}","${leave.startDate?.toISOString()}","${leave.endDate?.toISOString()}","${leave.reason}","${leave.status}","${leave.approver?.firstName} ${leave.approver?.lastName || ''}","${leave.approvedAt?.toISOString() || ''}","${leave.rejectionReason || ''}","${leave.createdAt?.toISOString()}"\n`;
    });

    res.header('Content-Type', 'text/csv');
    res.attachment('leave-report.csv');
    return res.send(csv);
  } catch (error) {
    console.error('Error exporting leave report:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};