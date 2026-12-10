export interface CachedResponse {
  body: string;
  etag: string;
}

export interface ServerResponse {
  status: number;
  body?: string;
  etag?: string;
}

export function revalidate(
  cached: CachedResponse,
  response: ServerResponse
): CachedResponse {
  if (response.status === 304) {
    return cached;
  }

  if (response.status === 200 && response.body !== undefined && response.etag !== undefined) {
    return {
      body: response.body,
      etag: response.etag,
    };
  }

  return cached;
}