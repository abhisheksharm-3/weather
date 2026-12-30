const REQUEST_TIMEOUT_MS = 10_000;

/**
 * Performs a GET request to an Open-Meteo endpoint.
 * @param endpoint - Full endpoint URL without a query string.
 * @param params - Query parameters. Arrays are sent as comma-separated lists.
 * @param signal - Aborts the request when the caller no longer needs the answer.
 * @throws {Error} On non-OK responses, network failures, and after 10 seconds without an answer.
 */
export async function apiGet<T>(
    endpoint: string,
    params: Record<string, string | number | readonly string[]>,
    signal: AbortSignal,
): Promise<T> {
    const url = new URL(endpoint);
    for (const [key, value] of Object.entries(params)) {
        url.searchParams.set(key, String(value));
    }

    const response = await fetch(url, {
        signal: AbortSignal.any([signal, AbortSignal.timeout(REQUEST_TIMEOUT_MS)]),
    });

    if (!response.ok) {
        throw new Error(`Open-Meteo answered ${response.status} ${response.statusText}`);
    }

    return response.json() as Promise<T>;
}
