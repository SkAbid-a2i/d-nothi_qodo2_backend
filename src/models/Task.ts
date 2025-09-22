import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database/connection';

export interface TaskAttributes {
  id?: number;
  title: string;
  description: string;
  category: string;
  service: string;
  assignedTo: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: Date;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  assignedToId: number;
  assignedById: number;
  completedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Task extends Model<TaskAttributes> implements TaskAttributes {
  public id!: number;
  public title!: string;
  public description!: string;
  public category!: string;
  public service!: string;
  public assignedTo!: string;
  public priority!: 'low' | 'medium' | 'high' | 'urgent';
  public dueDate?: Date;
  public status!: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  public assignedToId!: number;
  public assignedById!: number;
  public completedAt?: Date;
  public createdAt!: Date;
  public updatedAt!: Date;
}

Task.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    service: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    assignedTo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
      defaultValue: 'medium',
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('pending', 'in-progress', 'completed', 'cancelled'),
      defaultValue: 'pending',
    },
    assignedToId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    assignedById: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    completedAt: {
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
    modelName: 'Task',
    tableName: 'tasks',
    timestamps: true,
  }
);

export default Task;