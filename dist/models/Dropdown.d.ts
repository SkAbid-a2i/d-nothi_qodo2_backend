import { Model } from 'sequelize';
export interface DropdownAttributes {
    id?: number;
    name: string;
    value: string;
    label: string;
    parentId?: number;
    isActive: boolean;
    sortOrder: number;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare class Dropdown extends Model<DropdownAttributes> implements DropdownAttributes {
    id: number;
    name: string;
    value: string;
    label: string;
    parentId?: number;
    isActive: boolean;
    sortOrder: number;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=Dropdown.d.ts.map