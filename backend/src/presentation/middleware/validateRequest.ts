import { NextFunction, Request, Response } from 'express';
import { ZodSchema } from 'zod';
import { AppError } from '../errors/AppError';

type RequestPart = 'query' | 'body' | 'params';

export function validateRequest(schema: ZodSchema, part: RequestPart = 'query') {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[part]);
    if (!result.success) {
      const message = result.error.issues
        .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
        .join('; ');
      next(new AppError(message, 400));
      return;
    }
    req[part] = result.data;
    next();
  };
}