import type { Context, Env } from 'hono';

import type { ILogger } from '../logger/types';
import type { RequestVariables } from './requestLogger';

export class APIError extends Error {
    public status: number;
    constructor(message: string, status: number) {
        super(message);
        this.status = status;
        this.name = 'APIError';
    }
}

type ErrorStatus = 400 | 401 | 403 | 404 | 409 | 410 | 413 | 429 | 500 | 502 | 503;

const statusOf = (err: Error): ErrorStatus => {
    const e: Error & { status?: number } = err;

    // SAFETY: c.json accepts any numeric status at runtime; the union only satisfies Hono's ContentfulStatusCode typing for statuses callers attach to errors.
    return (e.status ?? 500) as ErrorStatus;
};

// Reads no request variables, so it fits an app with any Hono env.
export const legacyErrorHandler = <E extends Env>(err: Error, c: Context<E>): Response =>
    c.json({ error: err.message ?? 'Internal Server Error' }, statusOf(err));

// 5xx is logged at `error`, expected APIError 4xx (incl. 429) at `warn` so
// the dashboard's "Errors logged" panel reflects the right severity. Without a
// logger it is legacyErrorHandler.
export const errorHandler =
    (logger?: ILogger) =>
    (err: Error, c: Context<RequestVariables>): Response => {
        if (logger) {
            const statusCode = statusOf(err);
            const requestId = c.get('requestId');
            const method = c.req.method;
            const path = c.req.path;
            const userId = c.get('userId');
            const message = err.message ?? 'Internal Server Error';

            const core = { method, path, requestId, status: statusCode };
            const withUser = userId ? { ...core, userId } : core;

            const meta =
                err instanceof APIError ? { ...withUser, errorName: err.name } : { ...withUser, stack: err.stack };

            if (statusCode >= 500) {
                logger.error(message, { requestId }, meta);
            } else {
                logger.warn(message, { requestId }, meta);
            }
        }

        return legacyErrorHandler(err, c);
    };
