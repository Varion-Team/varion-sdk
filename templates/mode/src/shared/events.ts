// Event names and payloads shared by the server, game client and browser.
export const CHAT_MAX_LENGTH = 200;
const CHAT_HISTORY_LIMIT = 30;

export interface ChatLine {
  /** Server time in milliseconds since the Unix epoch. */
  at: number;
  /** An empty sender marks a server message. */
  from: string;
  text: string;
}

export interface UiState {
  lines: ChatLine[];
  typing: boolean;
}

// Apply the same formatting in the browser preview and on the server.
// A client can send values that do not match the TypeScript declarations.
export function chatText(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, CHAT_MAX_LENGTH);
}

export function appendLine(lines: readonly ChatLine[], line: ChatLine): ChatLine[] {
  return [...lines, line].slice(-CHAT_HISTORY_LIMIT);
}

export type ServerToClient = {
  '__NAME__:welcome': [];
  '__NAME__:chat': [line: ChatLine];
};

export type ClientToServer = {
  '__NAME__:hello': [];
};

export type ServerRpc = {
  '__NAME__:say': { args: [text: string]; result: { sent: boolean } };
};

export type ClientToUi = {
  'ui:state': [state: UiState];
};

export type UiToClient = {
  'ui:ready': [];
  'ui:send': [text: string];
  'ui:close': [];
};
