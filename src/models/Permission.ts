import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database/connection';

export interface PermissionAttributes {
  id?: number;
  roleId: string;
  resource: string;
  action: string;
  allowed: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Permission extends Model<PermissionAttributes> implements PermissionAttributes {
  public id!: number;
  public roleId!: string;
  public resource!: string;
  public action!: string;
  public allowed!: boolean;
  public createdAt!: Date;
  public updatedAt!: Date;
}

Permission.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    roleId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    resource: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    action: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    allowed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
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
    modelName: 'Permission',
    tableName: 'permissions',
    timestamps: true,
  }
);