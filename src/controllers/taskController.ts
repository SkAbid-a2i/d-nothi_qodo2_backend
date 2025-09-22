import { Request, Response } from 'express';
import { Task } from '../models/Task';
import { User } from '../models/User';
import { File } from '../models/File';
import { AuditLog } from '../models/AuditLog';

// Get all tasks
export const getAllTasks = async (req: Request, res: Response): Promise<Response> => {
  try {
    const tasks = await Task.findAll({
      include: [
        { model: User, as: 'assignedTo', attributes: ['firstName', 'lastName'] },
        { model: User, as: 'assignedBy', attributes: ['firstName', 'lastName'] },
        { model: File, as: 'files' }
      ],
      order: [['createdAt', 'DESC']]
    });
    return res.json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get task by ID
export const getTaskById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const task = await Task.findByPk(id, {
      include: [
        { model: User, as: 'assignedTo', attributes: ['firstName', 'lastName'] },
        { model: User, as: 'assignedBy', attributes: ['firstName', 'lastName'] },
        { model: File, as: 'files' }
      ]
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    return res.json(task);
  } catch (error) {
    console.error('Error fetching task:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Create task
export const createTask = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { title, description, category, service, assignedTo, priority, dueDate } = req.body;

    // Get user ID from request
    const assignedById = (req as any).user.id;

    // Create task
    const task = await Task.create({
      title,
      description,
      category,
      service,
      assignedTo,
      priority: priority || 'medium',
      dueDate,
      status: 'pending',
      assignedById,
      assignedToId: assignedById // For now, assign to creator
    });

    // Create audit log
    await AuditLog.create({
      userId: assignedById,
      action: 'CREATE_TASK',
      resource: 'Task',
      resourceId: task.id,
      details: JSON.stringify({ message: 'Task created', taskData: req.body }),
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    // Fetch task with associations
    const taskWithAssociations = await Task.findByPk(task.id, {
      include: [
        { model: User, as: 'assignedTo', attributes: ['firstName', 'lastName'] },
        { model: User, as: 'assignedBy', attributes: ['firstName', 'lastName'] },
        { model: File, as: 'files' }
      ]
    });

    return res.status(201).json(taskWithAssociations);
  } catch (error) {
    console.error('Error creating task:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Update task
export const updateTask = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const { title, description, category, service, assignedTo, priority, dueDate, status } = req.body;

    // Find task
    const task = await Task.findByPk(id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Store old values for audit log
    const oldValues: any = { ...task.toJSON() };

    // Update task
    const updatedTask = await task.update({
      title,
      description,
      category,
      service,
      assignedTo,
      priority,
      dueDate,
      status
    });

    // If task is completed, set completedAt
    if (status === 'completed' && !task.completedAt) {
      await updatedTask.update({ completedAt: new Date() });
    }

    // Create audit log
    await AuditLog.create({
      userId: (req as any).user.id,
      action: 'UPDATE_TASK',
      resource: 'Task',
      resourceId: task.id,
      details: JSON.stringify({ 
        message: 'Task updated', 
        oldValues: {
          title: oldValues.title,
          description: oldValues.description,
          category: oldValues.category,
          service: oldValues.service,
          assignedTo: oldValues.assignedTo,
          priority: oldValues.priority,
          dueDate: oldValues.dueDate,
          status: oldValues.status
        },
        newValues: req.body 
      }),
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    // Fetch task with associations
    const taskWithAssociations = await Task.findByPk(updatedTask.id, {
      include: [
        { model: User, as: 'assignedTo', attributes: ['firstName', 'lastName'] },
        { model: User, as: 'assignedBy', attributes: ['firstName', 'lastName'] },
        { model: File, as: 'files' }
      ]
    });

    return res.json(taskWithAssociations);
  } catch (error) {
    console.error('Error updating task:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete task
export const deleteTask = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    // Find task
    const task = await Task.findByPk(id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Create audit log
    await AuditLog.create({
      userId: (req as any).user.id,
      action: 'DELETE_TASK',
      resource: 'Task',
      resourceId: task.id,
      details: JSON.stringify({ message: 'Task deleted' }),
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    // Delete task
    await task.destroy();

    return res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get my tasks
export const getMyTasks = async (req: Request, res: Response): Promise<Response> => {
  try {
    const userId = (req as any).user.id;
    const tasks = await Task.findAll({
      where: { assignedToId: userId },
      include: [
        { model: User, as: 'assignedTo', attributes: ['firstName', 'lastName'] },
        { model: User, as: 'assignedBy', attributes: ['firstName', 'lastName'] },
        { model: File, as: 'files' }
      ],
      order: [['createdAt', 'DESC']]
    });
    return res.json(tasks);
  } catch (error) {
    console.error('Error fetching my tasks:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get team tasks
export const getTeamTasks = async (req: Request, res: Response): Promise<Response> => {
  try {
    const user = (req as any).user;
    const tasks = await Task.findAll({
      where: { 
        '$assignedTo.teamId$': user.teamId 
      },
      include: [
        { model: User, as: 'assignedTo', attributes: ['firstName', 'lastName', 'teamId'] },
        { model: User, as: 'assignedBy', attributes: ['firstName', 'lastName'] },
        { model: File, as: 'files' }
      ],
      order: [['createdAt', 'DESC']]
    });
    return res.json(tasks);
  } catch (error) {
    console.error('Error fetching team tasks:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};