import type { ErrorRequestHandler, RequestHandler } from 'express';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { AppError, NotFoundError } from "../utils/errors.js";

type ErrorBody = { error: { message: string; details?: unknown } };
type Mapped = { statusCode: number; body: ErrorBody };

const reply = (statusCode: number, message: string, details?: unknown): Mapped => ({
    statusCode,
    body: { error: details === undefined ? { message } : { message, details } },
});

export const notFoundHandler: RequestHandler = (req, _res, next) => {
    next(new NotFoundError(`Route ${req.method} ${req.originalUrl} not found`));
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
    if (res.headersSent) return next(err);
    const { statusCode, body } = toResponse(err);
    if (statusCode >= 500) console.error(err);
    res.status(statusCode).json(body);
};

function toResponse(err: unknown): Mapped {
    if (err instanceof AppError) {
        return reply(err.statusCode, err.message);
    }

    if (err instanceof z.ZodError) {
        return reply(400, 'Validation failed', z.flattenError(err).fieldErrors);
    }

    if (err instanceof mongoose.Error.ValidationError) {
        const details = Object.fromEntries(
            Object.entries(err.errors).map(([path, e]) => [path, e.message]),
        );
        return reply(400, 'Validation failed', details);
    }

    if (err instanceof mongoose.Error.CastError) {
        return reply(400, `Invalid ${err.path}`);
    }

    // TokenExpiredError extends JsonWebTokenError, so TokenExpiredError must come
    // before JsonWebTokenError.
    if (err instanceof jwt.TokenExpiredError) return reply(401, 'Token expired');
    if (err instanceof jwt.JsonWebTokenError) return reply(401, 'Invalid token');

    if (isDuplicateKey(err)) {
        const fields = Object.keys(err.keyValue ?? {}).join(', ') || 'Value';
        return reply(409, `${fields} already exists`);
    }

    // body-parser errors (malformed JSON 400, payload too large 413)
    if (isExposedHttpError(err)) {
        return reply(err.statusCode, err.message);
    }

    return reply(500, 'Internal server error');
}

function isDuplicateKey(err: unknown): err is { code: 11000; keyValue?: Record<string, unknown> } {
    return (
        typeof err === 'object' && err !== null &&
        'code' in err && err.code === 11000
    );
}

function isExposedHttpError(err: unknown) : err is { statusCode: number; message : string } {
    return (
        typeof err === 'object' && err !== null &&
        'statusCode' in err && typeof err.statusCode === 'number' &&
        'expose' in err && err.expose === true &&
        'message' in err && typeof err.message === 'string'
    );
}