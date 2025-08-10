/* Error types */

/**
 * Represents a generic application error.
 */
export interface AppError {
  message: string;
  code: number;
}

/**
 * Represents a not found error.
 */
export class NotFoundError extends Error implements AppError {
  code: number = 404;
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

/**
 * Represents a validation error.
 */
export class ValidationError extends Error implements AppError {
  code: number = 422;
  constructor(public errors: ValidationError[]) {
    super('Validation error');
    this.name = 'ValidationError';
  }
}