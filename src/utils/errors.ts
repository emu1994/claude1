export class AppError extends Error {
  constructor(
    public statusCode: number,
    public code: string,
    message: string,
    public details?: unknown
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const ErrorCodes = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  CONFLICT: 'CONFLICT',
  TOO_MANY_REQUESTS: 'TOO_MANY_REQUESTS',
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
} as const;

export function notFound(resource: string): AppError {
  return new AppError(404, ErrorCodes.NOT_FOUND, `${resource} not found`);
}

export function forbidden(): AppError {
  return new AppError(403, ErrorCodes.FORBIDDEN, 'Access denied');
}

export function conflict(message: string): AppError {
  return new AppError(409, ErrorCodes.CONFLICT, message);
}

export function unauthorized(message = 'Unauthorized'): AppError {
  return new AppError(401, ErrorCodes.UNAUTHORIZED, message);
}
