import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database/connection';

export interface AuditLogAttributes {
  id?: number;
  userId: number;
  action: string;
  resource: string;
  resourceId?: number;
  oldValue?: string;
  newValue?: string;
  details?: string;
  ipAddress?: string;
  userAgent?: string;
  createdAt?: Date;
}

export class AuditLog extends Model<AuditLogAttributes> implements AuditLogAttributes {
  public id!: number;
  public userId!: number;
  public action!: string;
  public resource!: string;
  public resourceId?: number;
  public oldValue?: string;
  public newValue?: string;
  public details?: string;
  public ipAddress?: string;
  public userAgent?: string;
  public createdAt!: Date;
}

AuditLog.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    action: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    resource: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    resourceId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    oldValue: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    newValue: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    details: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    ipAddress: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    userAgent: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: 'AuditLog',
    tableName: 'audit_logs',
    timestamps: true,
    createdAt: true,
    updatedAt: false,
  }
);

export default AuditLog;