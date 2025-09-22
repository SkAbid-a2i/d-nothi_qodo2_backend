import { Request, Response } from 'express';
import { Leave } from '../models/Leave';
import { User } from '../models/User';

// Get all leaves
export const getAllLeaves = async (req: Request, res: Response): Promise<Response> => {
  try {
    const leaves = await Leave.findAll({
      include: [
        { model: User, as: 'user', attributes: ['firstName', 'lastName'] },
        { model: User, as: 'approver', attributes: ['firstName', 'lastName'] }
      ],
      order: [['createdAt', 'DESC']]
    });
    return res.json(leaves);
  } catch (error) {
    console.error('Error fetching leaves:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get leave by ID
export const getLeaveById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const leave = await Leave.findByPk(id, {
      include: [
        { model: User, as: 'user', attributes: ['firstName', 'lastName'] },
        { model: User, as: 'approver', attributes: ['firstName', 'lastName'] }
      ]
    });

    if (!leave) {
      return res.status(404).json({ message: 'Leave not found' });
    }

    return res.json(leave);
  } catch (error) {
    console.error('Error fetching leave:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Create leave
export const createLeave = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { startDate, endDate, reason } = req.body;
    const userId = (req as any).user.id;

    // Validate dates
    if (new Date(startDate) >= new Date(endDate)) {
      return res.status(400).json({ message: 'End date must be after start date' });
    }

    // Create leave
    const leave = await Leave.create({
      userId,
      startDate,
      endDate,
      reason,
      status: 'pending'
    });

    // Fetch leave with user
    const leaveWithUser = await Leave.findByPk(leave.id, {
      include: [
        { model: User, as: 'user', attributes: ['firstName', 'lastName'] }
      ]
    });

    return res.status(201).json(leaveWithUser);
  } catch (error) {
    console.error('Error creating leave:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Update leave
export const updateLeave = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const { startDate, endDate, reason } = req.body;
    const userId = (req as any).user.id;

    // Find leave
    const leave = await Leave.findByPk(id);
    if (!leave) {
      return res.status(404).json({ message: 'Leave not found' });
    }

    // Check if user owns the leave
    if (leave.userId !== userId) {
      return res.status(403).json({ message: 'Not authorized to update this leave' });
    }

    // Check if leave is pending
    if (leave.status !== 'pending') {
      return res.status(400).json({ message: 'Cannot update leave that is not pending' });
    }

    // Validate dates
    if (new Date(startDate) >= new Date(endDate)) {
      return res.status(400).json({ message: 'End date must be after start date' });
    }

    // Update leave
    const updatedLeave = await leave.update({
      startDate,
      endDate,
      reason
    });

    // Fetch leave with user
    const leaveWithUser = await Leave.findByPk(updatedLeave.id, {
      include: [
        { model: User, as: 'user', attributes: ['firstName', 'lastName'] }
      ]
    });

    return res.json(leaveWithUser);
  } catch (error) {
    console.error('Error updating leave:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete leave
export const deleteLeave = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const userId = (req as any).user.id;

    // Find leave
    const leave = await Leave.findByPk(id);
    if (!leave) {
      return res.status(404).json({ message: 'Leave not found' });
    }

    // Check if user owns the leave
    if (leave.userId !== userId) {
      return res.status(403).json({ message: 'Not authorized to delete this leave' });
    }

    // Check if leave is pending
    if (leave.status !== 'pending') {
      return res.status(400).json({ message: 'Cannot delete leave that is not pending' });
    }

    // Delete leave
    await leave.destroy();

    return res.json({ message: 'Leave deleted successfully' });
  } catch (error) {
    console.error('Error deleting leave:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get my leaves
export const getMyLeaves = async (req: Request, res: Response): Promise<Response> => {
  try {
    const userId = (req as any).user.id;
    const leaves = await Leave.findAll({
      where: { userId },
      include: [
        { model: User, as: 'user', attributes: ['firstName', 'lastName'] },
        { model: User, as: 'approver', attributes: ['firstName', 'lastName'] }
      ],
      order: [['createdAt', 'DESC']]
    });
    return res.json(leaves);
  } catch (error) {
    console.error('Error fetching my leaves:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Approve leave
export const approveLeave = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const approverId = (req as any).user.id;

    // Find leave
    const leave = await Leave.findByPk(id);
    if (!leave) {
      return res.status(404).json({ message: 'Leave not found' });
    }

    // Check if leave is pending
    if (leave.status !== 'pending') {
      return res.status(400).json({ message: 'Leave is not pending' });
    }

    // Approve leave
    const updatedLeave = await leave.update({
      status: 'approved',
      approvedById: approverId,
      approvedAt: new Date()
    });

    // Fetch leave with users
    const leaveWithUsers = await Leave.findByPk(updatedLeave.id, {
      include: [
        { model: User, as: 'user', attributes: ['firstName', 'lastName'] },
        { model: User, as: 'approver', attributes: ['firstName', 'lastName'] }
      ]
    });

    return res.json(leaveWithUsers);
  } catch (error) {
    console.error('Error approving leave:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Reject leave
export const rejectLeave = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const { rejectionReason } = req.body;
    const rejecterId = (req as any).user.id;

    // Find leave
    const leave = await Leave.findByPk(id);
    if (!leave) {
      return res.status(404).json({ message: 'Leave not found' });
    }

    // Check if leave is pending
    if (leave.status !== 'pending') {
      return res.status(400).json({ message: 'Leave is not pending' });
    }

    // Reject leave
    const updatedLeave = await leave.update({
      status: 'rejected',
      approvedById: rejecterId,
      approvedAt: new Date(),
      rejectionReason
    });

    // Fetch leave with users
    const leaveWithUsers = await Leave.findByPk(updatedLeave.id, {
      include: [
        { model: User, as: 'user', attributes: ['firstName', 'lastName'] },
        { model: User, as: 'approver', attributes: ['firstName', 'lastName'] }
      ]
    });

    return res.json(leaveWithUsers);
  } catch (error) {
    console.error('Error rejecting leave:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};