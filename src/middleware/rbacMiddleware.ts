import { Request, Response, NextFunction } from 'express';
import pool from '../config/database';

// Memperluas interface Request Express secara eksplisit agar TypeScript mengenali properti req.user
export interface AuthRequest extends Request {
    user?: {
        id: number;
        role_id: number;
    };
}

export const checkPermission = (requiredPermission: string) => {
    return async (req: AuthRequest, res: Response, next: NextFunction) => {
        const userId = req.user?.id;
        
        if (!userId) {
            return res.status(401).send('Unauthorized: No user session found');
        }

        try {
            // Query mengambil daftar nama permission yang dimiliki oleh user bersangkutan
            const [rows] = await pool.query(
                `SELECT p.name FROM users u
                 JOIN roles r ON u.role_id = r.id
                 JOIN role_permissions rp ON r.id = rp.role_id
                 JOIN permissions p ON rp.permission_id = p.id
                 WHERE u.id = ?`,
                [userId]
            );

            const permissions = (rows as any[]).map(row => row.name);

            if (permissions.includes(requiredPermission)) {
                return next();
            } else {
                return res.status(403).send('Forbidden: insufficient permissions');
            }
        } catch (error) {
            console.error('RBAC Middleware Error:', error);
            return res.status(500).send('Internal Server Error');
        }
    };
};