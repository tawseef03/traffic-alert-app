import type { RequestHandler } from 'express';
import { verifyToken, type TokenPayload } from '../utils/jwt.js';
import { UnauthorizedError, ForbiddenError } from '../utils/errors.js';

type Role = 'user' | 'admin';

export const requireAuth: RequestHandler = (req, _res, next) => {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
        throw new UnauthorizedError('Missing token');
    }

    const token = header.slice(7);
    if (!token) {
        throw new UnauthorizedError('Missing token');
    }

    let payload : TokenPayload;

    try {
        payload = verifyToken(token);
    } catch {
        throw new UnauthorizedError('Invalid or expired token');
    }

    req.user = { id: payload.sub, role: payload.role };
    next();
};

export const requireRole = (...roles: Role[]): RequestHandler => {
    return (req, _res, next) => {
        if (!req.user) {
            throw new UnauthorizedError('Not authenticated');
        }
        if (!roles.includes(req.user.role)) {
            throw new ForbiddenError('Insufficient permissions');
        }
        next();
    }
}