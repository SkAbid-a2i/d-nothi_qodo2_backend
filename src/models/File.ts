import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database/connection';

export interface FileAttributes {
  id?: number;
  userId: number;
  taskId?: number;
  categoryId?: number;
  originalName: string;
  fileName: string;
  filePath: string;
  mimeType: string;
  size: number; // in bytes
  createdAt?: Date;
  updatedAt?: Date;
}

export class File extends Model<FileAttributes> implements FileAttributes {
  public id!: number;
  public userId!: number;
  public taskId?: number;
  public categoryId?: number;
  public originalName!: string;
  public fileName!: string;
  public filePath!: string;
  public mimeType!: string;
  public size!: number;
  public createdAt!: Date;
  public updatedAt!: Date;
}

File.init(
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
    taskId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    originalName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    fileName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    filePath: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    mimeType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    size: {
      type: DataTypes.BIGINT,
      allowNull: false,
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
    modelName: 'File',
    tableName: 'files',
    timestamps: true,
  }
);

export default File;