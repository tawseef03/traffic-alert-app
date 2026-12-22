import type { RequestHandler } from 'express';
import { UnauthorizedError, ForbiddenError } from '../utils/errors.js';
import { findSession } from '../services/session.service.js';
import { UserModel } from '../models/user.js';

type Role = 'user' | 'admin';

export const requireAuth: RequestHandler = async (req, _res, next) => {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
        throw new UnauthorizedError('Missing token');
    }

    const token = header.slice(7);
    if (!token) {
        throw new UnauthorizedError('Missing token');
    }

    const session = await findSession(token);
    if (!session) {
        throw new UnauthorizedError('Invalid or expired session');
    }

    const user = await UserModel.findById(session.userId);
    if (!user) {
        throw new UnauthorizedError('User not found');
    }

    const role = user.role === 'admin' ? 'admin' : 'user';
    req.user = { id: user._id.toString(), role: role };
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