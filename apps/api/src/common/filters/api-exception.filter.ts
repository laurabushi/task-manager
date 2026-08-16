import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { Request, Response } from 'express';
import { randomUUID } from 'node:crypto';

type ErrorBody = {
  code: string;
  details?: string[];
  message: string;
  path: string;
  requestId: string;
  statusCode: number;
  timestamp: string;
};

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const context = host.switchToHttp();
    const request = context.getRequest<Request>();
    const response = context.getResponse<Response>();
    const { code, details, message, statusCode } = this.toErrorDetails(exception);

    const requestId = request.header('x-request-id') ?? randomUUID();
    response.setHeader('x-request-id', requestId);

    const body: ErrorBody = {
      code,
      message,
      path: request.originalUrl,
      requestId,
      statusCode,
      timestamp: new Date().toISOString(),
    };

    if (details) {
      body.details = details;
    }

    response.status(statusCode).json(body);
  }

  private toErrorDetails(exception: unknown): {
    code: string;
    details?: string[];
    message: string;
    statusCode: number;
  } {
    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      if (exception.code === 'P2002') {
        return {
          code: 'CONFLICT',
          message: 'A record with the same unique value already exists.',
          statusCode: HttpStatus.CONFLICT,
        };
      }

      if (exception.code === 'P2025') {
        return {
          code: 'NOT_FOUND',
          message: 'The requested record was not found.',
          statusCode: HttpStatus.NOT_FOUND,
        };
      }
    }

    if (exception instanceof HttpException) {
      const errorResponse = exception.getResponse();
      const responseMessage =
        typeof errorResponse === 'object' && errorResponse !== null && 'message' in errorResponse
          ? errorResponse.message
          : undefined;
      const errorMessage =
        typeof errorResponse === 'string'
          ? errorResponse
          : typeof responseMessage === 'string' || Array.isArray(responseMessage)
            ? responseMessage
            : exception.message;
      const details = Array.isArray(errorMessage)
        ? errorMessage.filter((detail): detail is string => typeof detail === 'string')
        : undefined;
      const message = details
        ? 'Request validation failed.'
        : typeof errorMessage === 'string'
          ? errorMessage
          : exception.message;
      const statusCode = exception.getStatus();

      return {
        code: details ? 'VALIDATION_FAILED' : this.codeForStatus(statusCode),
        details,
        message,
        statusCode,
      };
    }

    return {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected server error occurred.',
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
    };
  }

  private codeForStatus(statusCode: number): string {
    const statusCodeNames: Record<number, string> = {
      [HttpStatus.BAD_REQUEST]: 'BAD_REQUEST',
      [HttpStatus.CONFLICT]: 'CONFLICT',
      [HttpStatus.FORBIDDEN]: 'FORBIDDEN',
      [HttpStatus.NOT_FOUND]: 'NOT_FOUND',
      [HttpStatus.UNAUTHORIZED]: 'UNAUTHORIZED',
    };

    return statusCodeNames[statusCode] ?? `HTTP_${statusCode}`;
  }
}
