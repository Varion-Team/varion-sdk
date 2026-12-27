// Visit counts belong to this resource and reset on restart.
const visits = new Map<string, number>();

export async function openStorage(): Promise<string> {
  return 'memory (until the resource restarts)';
}

export async function addVisit(account: string): Promise<number> {
  const total = (visits.get(account) ?? 0) + 1;
  visits.set(account, total);
  return total;
}

export async function closeStorage(): Promise<void> {
  visits.clear();
}
