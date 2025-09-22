import { Model } from 'sequelize';
export interface LeaveAttributes {
    id?: number;
    userId: number;
    startDate: Date;
    endDate: Date;
    reason: string;
    status: string;
    approvedById?: number;
    approvedAt?: Date;
    rejectionReason?: string;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare class Leave extends Model<LeaveAttributes> implements LeaveAttributes {
    id: number;
    userId: number;
    startDate: Date;
    endDate: Date;
    reason: string;
    status: string;
    approvedById?: number;
    approvedAt?: Date;
    rejectionReason?: string;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=Leave.d.ts.map