/**
 * Base error class for ixBrowser Local API errors.
 */
export class IXBrowserError extends Error {
    public readonly code: number;

    constructor(code: number, message?: string) {
        super(message ?? `ixBrowser API error (code=${code})`);
        this.code = code;
        this.name = 'IXBrowserError';
    }
}

/**
 * Thrown when the API response has an unexpected structure or an internal error occurs.
 */
export class UnexpectedError extends IXBrowserError {
    constructor(message: string) {
        super(1, message);
        this.name = 'UnexpectedError';
    }
}

/**
 * Thrown when the HTTP response status code is not 200.
 */
export class HttpError extends IXBrowserError {
    constructor(statusCode: number) {
        super(statusCode, `HTTP error (status=${statusCode})`);
        this.name = 'HttpError';
    }
}

/**
 * Thrown when the API returns a non-zero error code in the response body.
 */
export class ResponseError extends IXBrowserError {
    constructor(code: number, message: string) {
        super(code, message);
        this.name = 'ResponseError';
    }
}
