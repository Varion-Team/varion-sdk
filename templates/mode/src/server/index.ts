import type { Player } from '../../types/varion-server';
import { chatText } from '../shared/events';
import { emitAllClients, emitClient, onClient, onRpc } from './net';
import { addVisit, closeStorage, openStorage } from './storage';

interface Config {
  messagesPerSecond?: number;
  spawnX?: number;
  spawnY?: number;
  spawnZ?: number;
  spawnHeading?: number;
  spawnModel?: string;
}

const TITLE = '__TITLE_TS__';
const RESOURCE: string = varion.resourceName;
const config = varion.getResourceConfig() as Config;
const spawnPoint = {
  x: config.spawnX ?? 211.0,
  y: config.spawnY ?? -816.3,
  z: config.spawnZ ?? 30.7,
};

// The demo counts visits by name. Use a verified account ID for persistent player data.
const visitKey = (player: Player): string => player.name || `player-${player.id}`;

// Rate limits follow the connection, even if two players share a name.
const recentMessages = new Map<number, number[]>();

function messageAllowed(playerId: number): boolean {
  const now = Date.now();
  const recent = (recentMessages.get(playerId) ?? []).filter((at) => now - at < 1000);
  if (recent.length >= (config.messagesPerSecond ?? 3)) return false;
  recent.push(now);
  recentMessages.set(playerId, recent);
  return true;
}

function welcome(player: Player): void {
  if (player.valid && player.isReady) emitClient(player, '__NAME__:welcome');
}

varion.on(varion.Event.resourceStart, () => {
  void openStorage().then(
    (where) => varion.log(`[${RESOURCE}] storage: ${where}`),
    (error) => varion.logError(`[${RESOURCE}] storage is unavailable: ${error}`),
  );
  varion.log(`[${RESOURCE}] mode started: ${TITLE}`);
  // A resource restart leaves existing players in the world.
  for (const player of varion.getPlayers()) welcome(player);
});

varion.on(varion.Event.playerReady, async (player) => {
  const heading = ((config.spawnHeading ?? 157) * Math.PI) / 180;
  player.rot = { x: 0, y: 0, z: heading };
  player.spawn(config.spawnModel ?? 'mp_m_freemode_01', spawnPoint);
  welcome(player);

  const name = player.name;
  let greeting = `Welcome, ${name}!`;
  try {
    const visits = await addVisit(visitKey(player));
    if (visits > 1) greeting = `Welcome back, ${name}! Visit ${visits}.`;
  } catch (error) {
    varion.logError(`[${RESOURCE}] visits are not counted: ${error}`);
  }
  // The player may have disconnected while the database was responding.
  if (!player.valid || !player.isReady) return;
  emitClient(player, '__NAME__:chat', { at: Date.now(), from: '', text: greeting });
});

varion.on(varion.Event.playerDisconnect, (player, reason) => {
  recentMessages.delete(player.id);
  varion.log(`[${RESOURCE}] ${player.name} left: ${reason || 'connection closed'}`);
});

// The client can recreate its page independently of the server.
onClient('__NAME__:hello', welcome);

onRpc('__NAME__:say', (player, text) => {
  const said = chatText(text);
  if (!said || !messageAllowed(player.id)) return { sent: false };
  emitAllClients('__NAME__:chat', { at: Date.now(), from: player.name, text: said });
  return { sent: true };
});

varion.on(varion.Event.resourceStop, () => {
  recentMessages.clear();
  void closeStorage().catch((error) => {
    varion.logError(`[${RESOURCE}] could not close storage: ${error}`);
  });
});
