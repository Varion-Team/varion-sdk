import type { Player, VarionEventHandle } from '../../types/varion-server';
import type { ClientToServer, ServerRpc, ServerToClient } from '../shared/events';

type RpcArgs<K extends keyof ServerRpc> = ServerRpc[K]['args'];
type RpcResult<K extends keyof ServerRpc> = ServerRpc[K]['result'];

export function emitClient<K extends keyof ServerToClient>(
  player: Player,
  name: K,
  ...args: ServerToClient[K]
): void {
  player.emit<string>(name, ...args);
}

export function emitAllClients<K extends keyof ServerToClient>(
  name: K,
  ...args: ServerToClient[K]
): void {
  varion.emitAllClients<string>(name, ...args);
}

export function onClient<K extends keyof ClientToServer>(
  name: K,
  handler: (player: Player, ...args: ClientToServer[K]) => void,
): VarionEventHandle {
  return varion.onClient<string>(name, handler);
}

export function onRpc<K extends keyof ServerRpc>(
  name: K,
  handler: (player: Player, ...args: RpcArgs<K>) => RpcResult<K> | Promise<RpcResult<K>>,
): void {
  varion.onRpc<string>(name, handler);
}
