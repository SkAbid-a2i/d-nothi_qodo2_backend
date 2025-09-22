import { Model } from 'sequelize';
export interface TaskAttributes {
    id?: number;
    title: string;
    description: string;
    categoryId: number;
    serviceId: number;
    assignedToId: number;
    assignedById: number;
    status: string;
    priority: string;
    dueDate?: Date;
    completedAt?: Date;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare class Task extends Model<TaskAttributes> implements TaskAttributes {
    id: number;
    title: string;
    description: string;
    categoryId: number;
    serviceId: number;
    assignedToId: number;
    assignedById: number;
    status: string;
    priority: string;
    dueDate?: Date;
    completedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=Task.d.ts.map