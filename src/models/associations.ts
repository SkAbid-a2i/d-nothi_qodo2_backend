import { User } from './User';
import { Task } from './Task';
import { Leave } from './Leave';
import { Dropdown } from './Dropdown';
import { Permission } from './Permission';
import { AuditLog } from './AuditLog';
import File from './File';

// Set up model associations
export const setupAssociations = () => {
  // User associations
  User.hasMany(Task, { as: 'assignedTasks', foreignKey: 'assignedToId' });
  User.hasMany(Task, { as: 'createdTasks', foreignKey: 'assignedById' });
  User.hasMany(Leave, { foreignKey: 'userId' });
  User.hasMany(AuditLog, { foreignKey: 'userId' });
  User.hasMany(File, { as: 'userFiles', foreignKey: 'userId' });
  
  // Task associations
  Task.belongsTo(User, { as: 'assignedTo', foreignKey: 'assignedToId' });
  Task.belongsTo(User, { as: 'assignedBy', foreignKey: 'assignedById' });
  
  // Leave associations
  Leave.belongsTo(User, { foreignKey: 'userId' });
  Leave.belongsTo(User, { as: 'approvedByUser', foreignKey: 'approvedById' });
  
  // File associations
  File.belongsTo(User, { as: 'user', foreignKey: 'userId' });
  File.belongsTo(Task, { as: 'task', foreignKey: 'taskId' });
  
  // AuditLog associations
  AuditLog.belongsTo(User, { foreignKey: 'userId' });
  
  console.log('Model associations set up successfully');
};