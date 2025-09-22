import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

// Database configuration
const dbName = process.env.DB_NAME || 'd_nothi_db';
const dbUser = process.env.DB_USER || 'root';
const dbPassword = process.env.DB_PASSWORD || '';
const dbHost = process.env.DB_HOST || 'localhost';
const dbPort = process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306;

// Create Sequelize instance
export const sequelize = new Sequelize(dbName, dbUser, dbPassword, {
  host: dbHost,
  port: dbPort,
  dialect: 'mysql',
  logging: false, // Set to console.log to see SQL queries
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  },
  dialectOptions: {
    ssl: {
      rejectUnauthorized: false
    }
  }
});

// Import models after sequelize instance is created
export const initModels = () => {
  // Import all models
  const { User } = require('../models/User');
  const { Task } = require('../models/Task');
  const { Leave } = require('../models/Leave');
  const { Dropdown } = require('../models/Dropdown');
  const { Permission } = require('../models/Permission');
  const { AuditLog } = require('../models/AuditLog');
  const { File } = require('../models/File');
  
  // Set up model associations
  const { setupAssociations } = require('../models/associations');
  setupAssociations();
  
  console.log('Models initialized successfully');
};

export default sequelize;