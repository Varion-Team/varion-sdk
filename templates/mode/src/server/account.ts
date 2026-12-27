import type { Player } from '../../types/varion-server';

// __ACCOUNT_KEY__
// __ACCOUNT_CHECK__
// __ACCOUNT_LOCAL__
export function accountOf(player: Player): string | null {
  if (player.cloudAuthResult === varion.CloudAuthResult.Success) return player.cloudID;
  const local = ['::ffff:127.0.0.1', '127.0.0.1', '::1'].includes(player.ip);
  return local ? `local:${player.name}` : null;
}
