import { Model } from 'sequelize';
export interface FileAttributes {
    id?: number;
    originalName: string;
    fileName: string;
    path: string;
    mimeType: string;
    size: number;
    uploadedById: number;
    taskId?: number;
    categoryId?: number;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare class File extends Model<FileAttributes> implements FileAttributes {
    id: number;
    originalName: string;
    fileName: string;
    path: string;
    mimeType: string;
    size: number;
    uploadedById: number;
    taskId?: number;
    categoryId?: number;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=File.d.ts.map