export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface ProxyOptions {
  method?: HttpMethod;
  headers?: Record<string, string>;
  body?: unknown;
  credentials?: RequestCredentials;
}

export async function proxyFetch<T = unknown>(
  url: string,
  options: ProxyOptions = {}
): Promise<T> {
  const { method = 'GET', headers = {}, body, credentials = 'include' } = options;
  const fetchOptions: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    credentials,
  };
  if (body !== undefined) {
    fetchOptions.body = typeof body === 'string' ? body : JSON.stringify(body);
  }
  const response = await fetch(url, fetchOptions);
  let data;
  try {
    data = await response.json();
  } catch {
    data = undefined;
  }
  if (!response.ok) {
    throw new Error(data?.message || 'Request failed');
  }
  return data;
}

export const api = {
  get: <T>(url: string, options?: Omit<ProxyOptions, 'method' | 'body'>) =>
    proxyFetch<T>(url, { ...options, method: 'GET' }),
  post: <T>(url: string, body?: unknown, options?: Omit<ProxyOptions, 'method' | 'body'>) =>
    proxyFetch<T>(url, { ...options, method: 'POST', body }),
  put: <T >(url: string, body?: unknown, options?: Omit<ProxyOptions, 'method' | 'body'>) =>
    proxyFetch<T>(url, { ...options, method: 'PUT', body }),
  patch: <T = unknown>(url: string, body?: unknown, options?: Omit<ProxyOptions, 'method' | 'body'>) =>
    proxyFetch<T>(url, { ...options, method: 'PATCH', body }),
  delete: <T = unknown>(url: string, options?: Omit<ProxyOptions, 'method' | 'body'>) =>
    proxyFetch<T>(url, { ...options, method: 'DELETE' }),
};
