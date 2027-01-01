import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';

const N = 2 ** 15, R = 8, P = 2, KEY = 64;

const derive = (password: string, salt: Buffer) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password.normalize('NFKC'), salt, KEY, { N, r: R, p: P, maxmem: 64 * 1024 * 1024 }, (e, key) => (e ? reject(e) : resolve(key))),
  );

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString('base64')}$${(await derive(password, salt)).toString('base64')}`;
}

// Checked when the email is unknown, so that a wrong email takes as long as a wrong password.
const decoy = hashPassword(randomBytes(16).toString('hex'));

export async function verifyPassword(password: string, stored?: string): Promise<boolean> {
  const [, salt = '', key = ''] = (stored ?? (await decoy)).split('$');
  const expected = Buffer.from(key, 'base64');
  const same = timingSafeEqual(await derive(password, Buffer.from(salt, 'base64')), expected);
  return same && stored !== undefined;
}

export const newToken = () => randomBytes(32).toString('base64url');
export const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');

/** Counts failed tries in memory. With more than one server, keep the counts in a shared store. */
export class Limiter {
  private hits = new Map<string, { count: number; resetAt: number }>();
  private max: number;
  private windowMs: number;
  constructor(max: number, windowMs: number) {
    this.max = max;
    this.windowMs = windowMs;
  }
  blocked(key: string): boolean {
    const hit = this.hits.get(key);
    if (hit && hit.resetAt <= Date.now()) this.hits.delete(key);
    return (this.hits.get(key)?.count ?? 0) >= this.max;
  }
  hit(key: string) {
    if (this.hits.size > 10_000) for (const [k, h] of this.hits) if (h.resetAt <= Date.now()) this.hits.delete(k);
    const hit = this.hits.get(key);
    if (hit && hit.resetAt > Date.now()) hit.count++;
    else this.hits.set(key, { count: 1, resetAt: Date.now() + this.windowMs });
  }
  clear(key: string) {
    this.hits.delete(key);
  }
}
