// Browser storage can be missing or full. When it is, keep the value in memory for this visit.
const memory = new Map<string, string>();
type Area = 'local' | 'session';
const area = (name: Area) => (name === 'local' ? window.localStorage : window.sessionStorage);

export function readJson<T>(name: Area, key: string, fallback: T): T {
  let raw: string | null | undefined = memory.get(key);
  try {
    raw ??= area(name).getItem(key);
  } catch { /* use what is in memory */ }
  try {
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJson(name: Area, key: string, value: unknown) {
  const raw = JSON.stringify(value);
  try {
    area(name).setItem(key, raw);
    memory.delete(key);
  } catch {
    memory.set(key, raw);
  }
}

export function forget(name: Area, key: string) {
  memory.delete(key);
  try {
    area(name).removeItem(key);
  } catch { /* nothing stored */ }
}
