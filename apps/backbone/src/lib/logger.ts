const prefix = (level: string) =>
  `[${new Date().toISOString()}] [${level}]`;

export const logger = {
  info: (...args: unknown[]) => console.log(prefix("INFO"), ...args),
  warn: (...args: unknown[]) => console.warn(prefix("WARN"), ...args),
  error: (...args: unknown[]) => console.error(prefix("ERROR"), ...args),
};
