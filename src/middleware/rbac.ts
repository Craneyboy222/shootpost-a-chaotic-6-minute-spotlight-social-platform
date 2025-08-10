import { Request, Response, NextFunction } from 'express';

const rolesPermissions = {
  user: ['read'],
  admin: ['read', 'write', 'delete']
};

export const authorizeRole = (allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user?.role;
    if (!userRole || !allowedRoles.includes(userRole)) {
      return res.status(403).send('Forbidden');
    }
    next();
  };
};