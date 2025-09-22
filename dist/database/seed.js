"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const connection_1 = require("./connection");
const User_1 = require("../models/User");
const Dropdown_1 = require("../models/Dropdown");
const bcrypt_1 = __importDefault(require("bcrypt"));
const SALT_ROUNDS = 12;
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
    { name: 'category', value: 'application', label: 'Application', isActive: true, sortOrder: 1 },
    { name: 'category', value: 'complaint', label: 'Complaint', isActive: true, sortOrder: 2 },
    { name: 'category', value: 'inquiry', label: 'Inquiry', isActive: true, sortOrder: 3 },
    { name: 'category', value: 'request', label: 'Request', isActive: true, sortOrder: 4 },
    { name: 'service', value: 'passport', label: 'Passport', isActive: true, sortOrder: 1, parentId: 1 },
    { name: 'service', value: 'visa', label: 'Visa', isActive: true, sortOrder: 2, parentId: 1 },
    { name: 'service', value: 'nid', label: 'National ID', isActive: true, sortOrder: 3, parentId: 1 },
    { name: 'service', value: 'birth_certificate', label: 'Birth Certificate', isActive: true, sortOrder: 4, parentId: 1 }
];
const seed = async () => {
    try {
        await connection_1.sequelize.sync({ alter: true });
        console.log('Database synchronized');
        const usersWithHashedPasswords = await Promise.all(sampleUsers.map(async (user) => ({
            ...user,
            password: await bcrypt_1.default.hash(user.password, SALT_ROUNDS)
        })));
        await User_1.User.bulkCreate(usersWithHashedPasswords, { validate: true });
        console.log('Users seeded successfully');
        await Dropdown_1.Dropdown.bulkCreate(sampleDropdowns);
        console.log('Dropdowns seeded successfully');
        console.log('Database seeding completed successfully');
    }
    catch (error) {
        console.error('Error seeding database:', error);
    }
};
seed();
//# sourceMappingURL=seed.js.map