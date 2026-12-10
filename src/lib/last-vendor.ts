const KEY = "mboachop:last-vendor";

export function rememberVendor(
  id: string,
  storage = localStorage
): void {
  try {
    storage.setItem(KEY, id);
  } catch {
    // If storage is unavailable, the application still works.
  }
}

export function lastVendor(
  storage = localStorage
): string | undefined {
  try {
    return storage.getItem(KEY) ?? undefined;
  } catch {
    return undefined;
  }
}