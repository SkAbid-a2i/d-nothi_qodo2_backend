"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dropdown = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../database/connection");
class Dropdown extends sequelize_1.Model {
}
exports.Dropdown = Dropdown;
Dropdown.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    value: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    label: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    parentId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
    sortOrder: {
        type: sequelize_1.DataTypes.INTEGER,
        defaultValue: 0,
    },
}, {
    sequelize: connection_1.sequelize,
    modelName: 'Dropdown',
    tableName: 'dropdowns',
    timestamps: true,
});
//# sourceMappingURL=Dropdown.js.map