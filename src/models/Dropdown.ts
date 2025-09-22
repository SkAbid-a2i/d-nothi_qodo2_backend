import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database/connection';

export interface DropdownAttributes {
  id?: number;
  name: string;
  value: string;
  label: string;
  parentId?: number;
  isActive: boolean;
  sortOrder: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Dropdown extends Model<DropdownAttributes> implements DropdownAttributes {
  public id!: number;
  public name!: string;
  public value!: string;
  public label!: string;
  public parentId?: number;
  public isActive!: boolean;
  public sortOrder!: number;
  public createdAt!: Date;
  public updatedAt!: Date;
}

Dropdown.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    value: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    label: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    parentId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    sortOrder: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: 'Dropdown',
    tableName: 'dropdowns',
    timestamps: true,
  }
);