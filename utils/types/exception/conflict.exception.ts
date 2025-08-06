import { StatusCodes } from "http-status-codes";

class ConflictException extends Error {
  statusCode: number; // HTTP status (e.g. 409)
  isOperational: boolean; // Used to classify if it’s recoverable

  constructor(
    message: string | undefined, // Error message
    statusCode: number = StatusCodes.CONFLICT, // Default = 409
    isOperational = true,
    stack = ""
  ) {
    super(message); // Pass to native Error class
    this.statusCode = statusCode;
    this.isOperational = isOperational;

    // Capture the actual call stack (from where it's thrown)
    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export default ConflictException;
