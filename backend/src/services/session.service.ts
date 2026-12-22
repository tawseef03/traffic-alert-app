import crypto from 'node:crypto';
import type { HydratedDocument } from 'mongoose';
import { type Session, SessionModel } from '../models/session.js';
import { config } from '../config/index.js';

export async function createSession(userId: string): Promise<string> {
    const rawToken = crypto.randomBytes(32).toString('base64url');
    
    await SessionModel.create({
        userId: userId,
        tokenHash: hashToken(rawToken),
        expiresAt: new Date(Date.now() + config.auth.sessionDays * 24 * 60 * 60 * 1000),
    });

    return rawToken;
}

export async function findSession(token: string): Promise<HydratedDocument<Session> | null> {
    const hash = hashToken(token);

    // MongoDB checks for documents that are past its TTL every 60s. So, when a session expires, there
    // is still <60s time before the session is deleted from the database. Thus, the 'expiresAt' inside
    // the query.
    const result = await SessionModel.findOne( { tokenHash: hash, expiresAt: { $gt: new Date() } } );

    return result;
}

export async function deleteSession(token: string): Promise<void> {
    await SessionModel.deleteOne({ tokenHash: hashToken(token) });
}

export async function deleteAllSessions(userId: string): Promise<void> {
    await SessionModel.deleteMany({ userId: userId });
}

export function hashToken(token: string): string {
    return crypto.createHash('sha256').update(token, "utf8").digest('hex');
}