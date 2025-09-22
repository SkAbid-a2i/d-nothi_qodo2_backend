"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Permission = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../database/connection");
class Permission extends sequelize_1.Model {
}
exports.Permission = Permission;
Permission.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    roleId: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    resource: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    action: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    allowed: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false,
    },
}, {
    sequelize: connection_1.sequelize,
    modelName: 'Permission',
    tableName: 'permissions',
    timestamps: true,
});
//# sourceMappingURL=Permission.js.map