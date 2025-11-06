import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { Prisma } from '@prisma/client';
import { ErrorCodes } from './enums';
import { Exception } from 'src/gaurds/exception';


export class CustomException extends Exception {
  public message: string | undefined;
  public status: number;
  public details?: any;


  constructor(errorcode: ErrorCodes, message?: string, status: number = HttpStatus.BAD_REQUEST, details?: any) {
    super(errorcode);
    this.message = message;
    this.status = status;
    this.details = details;
  }
}
@Catch()
export class ExceptionMiddleware implements ExceptionFilter {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) { }

  catch(exception: any, host: ArgumentsHost) {
    console.log(exception)
    const { httpAdapter } = this.httpAdapterHost;
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      if (exception.code === 'P2002') {
        const field = Array.isArray(exception.meta?.target) ? exception.meta.target.join(', ') : String(exception.meta?.target ?? '');
        console.log(ErrorCodes.DUPLICATE_ENTRY)
        return httpAdapter.reply(response, { error: { message: 'Duplicate entry', code: ErrorCodes.DUPLICATE_ENTRY, field } }, HttpStatus.BAD_REQUEST);
      }
      return httpAdapter.reply(response, { error: { message: 'Database error', code: ErrorCodes.DB_ERROR } }, HttpStatus.EXPECTATION_FAILED);
    }

    if (exception instanceof CustomException) {
      return httpAdapter.reply(
        response,
        { error: { message: exception.message, errorcode: exception.errorcode } },
        500,
      );
    }

    // Fallback for all other errors
    return httpAdapter.reply(response, { ...exception, message: 'Internal server error' }, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}
