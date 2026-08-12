export function formatId(prefix: string, id: number): string {
  return `${prefix}-${String(id).padStart(4, '0')}`;
}

export function humanize(input: string): string {
  return input
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

export function truncate(input: string, max: number): string {
  return input.length <= max ? input : input.slice(0, max - 1) + '…';
}
