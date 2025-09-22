import { Model } from 'sequelize';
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
export declare class User extends Model<UserAttributes> implements UserAttributes {
    id: number;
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
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=User.d.ts.map