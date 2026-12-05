import jwt from 'jsonwebtoken';
import type { Request, Response, NextFunction } from 'express';
import { config } from '../config/index';

const generateToken = (res: Response, userId: number) => {
    const token = jwt.sign({ userId }, config.jwtSecret, {
        expiresIn: '1d',
    });

    // TODO: rewrite this line after user.dto.ts
    res.json({ token , userId });
};

export default generateToken;