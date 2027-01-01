/** The address of a file in /public. The one-file preview carries its pictures inside the page instead. */
export const asset = (path: string): string =>
  (window as { __assets?: Record<string, string> }).__assets?.[path] ?? `${import.meta.env.BASE_URL}${path}`;
