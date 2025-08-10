/* Analytics utilities */

import { performance } from 'perf_hooks';

/**
 * Records the execution time of a function.
 * @param fn - The function to measure.
 * @param args - Arguments to pass to the function.
 * @returns The result of the function and the execution time in milliseconds.
 */
export function measureExecutionTime(fn: Function, ...args: any[]): { result: any; time: number } {
  const start = performance.now();
  const result = fn(...args);
  const end = performance.now();
  return { result, time: end - start };
}

/**
 * Logs a message with a timestamp.
 * @param message - The message to log.
 */
export function logWithTimestamp(message: string): void {
  console.log(`[${new Date().toISOString()}] ${message}`);
}