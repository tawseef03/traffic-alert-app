import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';

export interface TokenPayload {
    sub: string;
    role: 'user' | 'admin';
}

export function signToken(userId: string, role: TokenPayload['role']) : string {
    return jwt.sign(
        { sub: userId, role },
        config.jwtSecret,
        { expiresIn: config.auth.jwtExpiresIn as jwt.SignOptions['expiresIn'] }
    );
}

export function verifyToken(token: string): TokenPayload {
    return jwt.verify(token, config.jwtSecret) as TokenPayload;
}