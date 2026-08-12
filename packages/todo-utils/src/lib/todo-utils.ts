export function pluralize(count: number, singular: string, plural?: string) {
  const other = plural ?? `${singular}s`;
  return count === 1 ? singular : other;
}

export function summarize(remaining: number, total: number): string {
  if (total === 0) return 'No todos yet';
  if (remaining === 0) return `All ${total} done`;
  return `${remaining} of ${total} ${pluralize(total, 'todo')} left`;
}
