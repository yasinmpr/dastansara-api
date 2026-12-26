import HttpErrors from "http-errors";
import type { ErrorRequestHandler, RequestHandler } from "express";

interface ErrorResponse {
    statusCode: number;
    type: string;
    message: string;
    code?: string | undefined;
    details?: unknown;
}

export const notFoundHandler: RequestHandler = () => {
    throw new HttpErrors.NotFound("Route not found");
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
    if (res.headersSent) {
        next(err);
        return;
    }

    let statusCode = 500;
    let type = "InternalServerError";
    let message = "Internal server error";
    let code: string | undefined;
    let details: unknown;

    if (HttpErrors.isHttpError(err)) {
        statusCode = err.statusCode;
        type = err.name;

        if (err.expose) {
            message = err.message;
            code = err.code;
            details = err.details;
        }
    }

    if (statusCode >= 500) {
        // Log server errors for debugging purposes
        // its going to replace with a logger in the future for better error tracking and monitoring
        console.error(err);
    }

    const body: ErrorResponse = { statusCode, type, message, code, details };
    res.status(statusCode).json(body);
};
