import { env } from '../config/env';
import { NextFunction, Request, Response } from 'express';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({
        message: err.message || 'Server Error',
        stack: env.isProduction ? null : err.stack,
    });
};
