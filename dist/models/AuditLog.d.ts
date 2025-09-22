import { Model } from 'sequelize';
export interface AuditLogAttributes {
    id?: number;
    userId: number;
    action: string;
    resource: string;
    resourceId?: number;
    oldValue?: string;
    newValue?: string;
    ipAddress?: string;
    userAgent?: string;
    createdAt?: Date;
}
export declare class AuditLog extends Model<AuditLogAttributes> implements AuditLogAttributes {
    id: number;
    userId: number;
    action: string;
    resource: string;
    resourceId?: number;
    oldValue?: string;
    newValue?: string;
    ipAddress?: string;
    userAgent?: string;
    createdAt: Date;
}
//# sourceMappingURL=AuditLog.d.ts.map