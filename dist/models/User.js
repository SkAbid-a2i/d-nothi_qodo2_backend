"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../database/connection");
class User extends sequelize_1.Model {
}
exports.User = User;
User.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    firstName: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    lastName: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        },
    },
    password: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    role: {
        type: sequelize_1.DataTypes.ENUM('systemadmin', 'admin', 'supervisor', 'agent'),
        allowNull: false,
    },
    officeId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    teamId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
    storageQuota: {
        type: sequelize_1.DataTypes.FLOAT,
        defaultValue: 500,
    },
    usedStorage: {
        type: sequelize_1.DataTypes.FLOAT,
        defaultValue: 0,
    },
    lastLogin: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
}, {
    sequelize: connection_1.sequelize,
    modelName: 'User',
    tableName: 'users',
    timestamps: true,
});
//# sourceMappingURL=User.js.map