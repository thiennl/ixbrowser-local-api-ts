import { HTTP_CODE_FOR_SUCCESS, RESULT_CODE_FOR_SUCCESS } from './consts.js';
import { UnexpectedError, HttpError, ResponseError } from './errors.js';

/**
 * Whether to log HTTP requests/responses to console (for debugging).
 */
export let showRequestLog = false;

/**
 * Set the request logging flag.
 */
export function setShowRequestLog(value: boolean): void {
    showRequestLog = value;
}

/**
 * Send a POST request to the ixBrowser local API and parse the response.
 *
 * @param url - The full API URL
 * @param params - The JSON body parameters
 * @returns The `data` field from the response, or `true` if no data field is present
 * @throws {UnexpectedError} If the response structure is unexpected or a network error occurs
 * @throws {HttpError} If the HTTP status code is not 200
 * @throws {ResponseError} If the API returns a non-zero error code
 */
export async function getApiResponse(
    url: string,
    params: Record<string, unknown> = {},
): Promise<unknown> {
    if (showRequestLog) {
        console.log('[debug info] request url=', url);
        console.log('[debug info] request params=', params);
    }

    let response: Response;

    try {
        response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(params),
            signal: AbortSignal.timeout(20_000),
        });
    } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : String(e);
        throw new UnexpectedError('exception desc: ' + msg);
    }

    if (response.status !== HTTP_CODE_FOR_SUCCESS) {
        throw new HttpError(response.status);
    }

    const text = await response.text();

    if (showRequestLog) {
        console.log('[debug info] response string=', text);
    }

    let result: Record<string, unknown>;
    try {
        result = JSON.parse(text);
    } catch {
        throw new UnexpectedError('Failed to parse JSON response');
    }

    if (!('error' in result) || typeof result['error'] !== 'object' || result['error'] === null) {
        throw new UnexpectedError("The returned data does not contain the 'error' key");
    }

    const errorObj = result['error'] as Record<string, unknown>;

    if (!('code' in errorObj)) {
        throw new UnexpectedError("The returned data does not contain the 'error.code' key");
    }

    if (errorObj['code'] !== RESULT_CODE_FOR_SUCCESS) {
        throw new ResponseError(
            errorObj['code'] as number,
            (errorObj['message'] as string) ?? 'Unknown error',
        );
    }

    if ('data' in result) {
        return result['data'];
    }

    return true;
}
