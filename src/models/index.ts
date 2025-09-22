import { sequelize } from '../database/connection';
import { User } from './User';
import { Task } from './Task';
import { Leave } from './Leave';
import { Dropdown } from './Dropdown';
import { Permission } from './Permission';
import { AuditLog } from './AuditLog';
import { File } from './File';

// Sync all models
sequelize.sync({ alter: true });

export { 
  sequelize,
  User, 
  Task, 
  Leave, 
  Dropdown, 
  Permission, 
  AuditLog, 
  File 
};