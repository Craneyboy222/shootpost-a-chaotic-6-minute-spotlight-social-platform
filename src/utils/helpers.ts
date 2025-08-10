export function formatDate(dateString: string): string {
  const options = { year: 'numeric', month: 'long', day: 'numeric' } as const;
  return new Date(dateString).toLocaleDateString(undefined, options);
}

export function calculateTimeLeft(endTime: string): number {
  const end = new Date(endTime).getTime();
  const now = new Date().getTime();
  return Math.max(end - now, 0);
}
