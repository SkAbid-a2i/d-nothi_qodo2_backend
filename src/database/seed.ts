import { sequelize } from './connection';
import { User } from '../models/User';
import { Task } from '../models/Task';
import { Leave } from '../models/Leave';
import { Dropdown } from '../models/Dropdown';
import { Permission } from '../models/Permission';
import bcrypt from 'bcryptjs';

const SALT_ROUNDS = 12;

// Sample data
const sampleUsers = [
  {
    firstName: 'System',
    lastName: 'Admin',
    email: 'systemadmin@dnothi.com',
    password: 'SystemAdmin123!',
    role: 'systemadmin',
    isActive: true,
    storageQuota: 500,
    usedStorage: 0
  },
  {
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@dnothi.com',
    password: 'Admin123!',
    role: 'admin',
    isActive: true,
    storageQuota: 500,
    usedStorage: 0
  },
  {
    firstName: 'Supervisor',
    lastName: 'User',
    email: 'supervisor@dnothi.com',
    password: 'Supervisor123!',
    role: 'supervisor',
    isActive: true,
    storageQuota: 500,
    usedStorage: 0
  },
  {
    firstName: 'Agent',
    lastName: 'User',
    email: 'agent@dnothi.com',
    password: 'Agent123!',
    role: 'agent',
    isActive: true,
    storageQuota: 500,
    usedStorage: 0
  }
];

const sampleDropdowns = [
  // Sources
  { name: 'source', value: 'online_portal', label: 'Online Portal', isActive: true, sortOrder: 1 },
  { name: 'source', value: 'walk_in', label: 'Walk-in', isActive: true, sortOrder: 2 },
  { name: 'source', value: 'phone_call', label: 'Phone Call', isActive: true, sortOrder: 3 },
  { name: 'source', value: 'email', label: 'Email', isActive: true, sortOrder: 4 },
  
  // Categories
  { name: 'category', value: 'application', label: 'Application', isActive: true, sortOrder: 1 },
  { name: 'category', value: 'complaint', label: 'Complaint', isActive: true, sortOrder: 2 },
  { name: 'category', value: 'inquiry', label: 'Inquiry', isActive: true, sortOrder: 3 },
  { name: 'category', value: 'request', label: 'Request', isActive: true, sortOrder: 4 },
  
  // Services
  { name: 'service', value: 'passport', label: 'Passport', isActive: true, parentId: 1, sortOrder: 1 },
  { name: 'service', value: 'visa', label: 'Visa', isActive: true, parentId: 1, sortOrder: 2 },
  { name: 'service', value: 'nid', label: 'National ID', isActive: true, parentId: 1, sortOrder: 3 },
  { name: 'service', value: 'birth_certificate', label: 'Birth Certificate', isActive: true, parentId: 1, sortOrder: 4 },
  
  // Office Names
  { name: 'office_name', value: 'dhaka', label: 'Dhaka Office', isActive: true, sortOrder: 1 },
  { name: 'office_name', value: 'chittagong', label: 'Chittagong Office', isActive: true, sortOrder: 2 },
  { name: 'office_name', value: 'sylhet', label: 'Sylhet Office', isActive: true, sortOrder: 3 },
  { name: 'office_name', value: 'rajshahi', label: 'Rajshahi Office', isActive: true, sortOrder: 4 }
];

const seed = async () => {
  try {
    // Sync database
    await sequelize.sync({ alter: true });
    console.log('Database synchronized');

    // Check if users already exist
    const userCount = await User.count();
    if (userCount === 0) {
      // Hash passwords and create users
      const usersWithHashedPasswords = await Promise.all(
        sampleUsers.map(async (user) => ({
          ...user,
          password: await bcrypt.hash(user.password, SALT_ROUNDS)
        }))
      );

      // Create users
      await User.bulkCreate(usersWithHashedPasswords, { validate: true });
      console.log('Users seeded successfully');
    } else {
      console.log('Users already exist, skipping user seeding');
    }

    // Check if dropdowns already exist
    const dropdownCount = await Dropdown.count();
    if (dropdownCount === 0) {
      // Create dropdowns
      await Dropdown.bulkCreate(sampleDropdowns);
      console.log('Dropdowns seeded successfully');
    } else {
      console.log('Dropdowns already exist, skipping dropdown seeding');
    }

    console.log('Database seeding completed successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

seed();