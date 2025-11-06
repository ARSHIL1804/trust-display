// services/proxyService.ts
const API_BASE_URL = 'http://localhost:3000/'; // Optional base URL

type RequestParams = {
    url: string;
    body?: unknown;
    params?: Record<string, string>;
    headers?: Record<string, string>;
};

const buildUrl = (url: string, params?: Record<string, string>) => {
    if (!params) return url;
    const query = new URLSearchParams(params).toString();
    return `${url}?${query}`;
};

export const communicationProxyService = {
    get: async <T>({ url, params }: RequestParams): Promise<T> => {
        const response = await fetch(buildUrl(API_BASE_URL + url, params), {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        const result = await response.json();
        if (!response.ok) {
            throw result.error;
        };
        return result.data;
    },

    post: async <T>({ url, body }: RequestParams): Promise<T> => {
        const response = await fetch(API_BASE_URL + url, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });
        const result = await response.json();
        if (!response.ok) {
            throw result.error;
        };
        return result.data;
    },

    put: async <T>({ url, body, headers }: RequestParams): Promise<T> => {
        const response = await fetch(API_BASE_URL + url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                ...headers,
            },
            body: JSON.stringify(body),
        });
        return await response.json();
    },

    patch: async <T>({ url, body }: RequestParams): Promise<T> => {
        const response = await fetch(API_BASE_URL + url, {
            method: 'PATCH',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        const result = await response.json();

        if (!response.ok) {
            throw result.error;
        }

        return result.data;
    },

    delete: async <T>({ url, params, headers }: RequestParams): Promise<T> => {
        const response = await fetch(buildUrl(API_BASE_URL + url, params), {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                ...headers,
            },
        });
        return await response.json();
    },
};
