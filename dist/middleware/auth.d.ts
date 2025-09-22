import { Request, Response, NextFunction } from 'express';
export declare const authenticateToken: (req: Request, res: Response, next: NextFunction) => Promise<Response | void>;
export declare const authorizeRole: (roles: string[]) => (req: Request, res: Response, next: NextFunction) => Response | void;
//# sourceMappingURL=auth.d.ts.map