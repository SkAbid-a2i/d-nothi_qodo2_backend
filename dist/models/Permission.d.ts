import { Model } from 'sequelize';
export interface PermissionAttributes {
    id?: number;
    roleId: string;
    resource: string;
    action: string;
    allowed: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare class Permission extends Model<PermissionAttributes> implements PermissionAttributes {
    id: number;
    roleId: string;
    resource: string;
    action: string;
    allowed: boolean;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=Permission.d.ts.map