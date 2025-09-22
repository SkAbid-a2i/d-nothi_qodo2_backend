import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database/connection';

export interface UserAttributes {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: string;
  officeId?: number;
  teamId?: number;
  isActive: boolean;
  storageQuota: number;
  usedStorage: number;
  lastLogin?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export class User extends Model<UserAttributes> implements UserAttributes {
  public id!: number;
  public firstName!: string;
  public lastName!: string;
  public email!: string;
  public password!: string;
  public role!: string;
  public officeId?: number;
  public teamId?: number;
  public isActive!: boolean;
  public storageQuota!: number;
  public usedStorage!: number;
  public lastLogin?: Date;
  public createdAt!: Date;
  public updatedAt!: Date;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      // Remove the unique constraint to avoid TiDB issues
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM('systemadmin', 'admin', 'supervisor', 'agent'),
      allowNull: false,
    },
    officeId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    teamId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    storageQuota: {
      type: DataTypes.FLOAT,
      defaultValue: 500, // 500MB default quota
    },
    usedStorage: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    lastLogin: {
      type: DataTypes.DATE,
      allowNull: true,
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
    modelName: 'User',
    tableName: 'users',
    timestamps: true,
    // Add unique constraint at table level instead of column level
    indexes: [
      {
        unique: true,
        fields: ['email']
      }
    ]
  }
);