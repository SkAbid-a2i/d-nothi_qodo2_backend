import { Request, Response } from 'express';
export declare const getAllLeaves: (req: Request, res: Response) => Promise<Response>;
export declare const getLeaveById: (req: Request, res: Response) => Promise<Response>;
export declare const createLeave: (req: Request, res: Response) => Promise<Response>;
export declare const updateLeave: (req: Request, res: Response) => Promise<Response>;
export declare const deleteLeave: (req: Request, res: Response) => Promise<Response>;
export declare const getMyLeaves: (req: Request, res: Response) => Promise<Response>;
export declare const approveLeave: (req: Request, res: Response) => Promise<Response>;
export declare const rejectLeave: (req: Request, res: Response) => Promise<Response>;
//# sourceMappingURL=leaveController.d.ts.map