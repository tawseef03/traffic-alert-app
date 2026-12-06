export class AppError extends Error {
    constructor(public readonly statusCode: number, message: string) {
        super(message);
        this.name = new.target.name;
    }
}

export class BadRequestError extends AppError {
    constructor(msg = 'Bad request') {
        super(400, msg);
    }
}
export class UnauthorizedError extends AppError {
    constructor(msg = 'Unauthorized') {
        super(401, msg);
    }
}
export class ForbiddenError extends AppError {
    constructor(msg = 'Forbidden') {
        super(403, msg);
    }
}
export class NotFoundError extends AppError {
    constructor(msg = 'Not found') {
        super(404, msg);
    }
}
export class ConflictError extends AppError {
    constructor(msg = 'Conflict') {
        super(409, msg);
    }
}
export class TooManyRequestsError extends AppError {
    constructor(msg = 'Too many requests, try again later') {
        super(429, msg);
    }
}