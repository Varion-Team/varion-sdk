import { hideHudComponentThisFrame, mpTextChatDisable } from '@varion/natives';
import { callServer, emitServer, onServer, page, type Page } from './net';
import { appendLine, type ChatLine, type UiState } from '../shared/events';

const RESOURCE: string = varion.resourceName;
const CHAT_KEY = 84; // T
// GTA draws these in the same corner as the mode logo.
const GTA_HUD_HIDDEN = [1, 2, 3, 4, 13];

let ui: Page | null = null;
let state: UiState = { lines: [], typing: false };

const render = () => ui?.emit('ui:state', state);

function setTyping(on: boolean): void {
  if (!ui || state.typing === on) return;
  state = { ...state, typing: on };
  if (on) ui.view.focus();
  else ui.view.unfocus();
  render();
}

function addLine(line: ChatLine): void {
  state = { ...state, lines: appendLine(state.lines, line) };
  render();
}

async function say(text: string): Promise<void> {
  try {
    // Successful messages arrive through the same broadcast as everyone else's.
    const { sent } = await callServer('__NAME__:say', text);
    if (!sent)
      addLine({ at: Date.now(), from: '', text: 'Not so fast: the message was not sent.' });
  } catch (error) {
    varion.logError(`[${RESOURCE}] the message was not sent: ${String(error)}`);
  }
}

varion.on(varion.Event.resourceStart, () => {
  // Both chats use the same key.
  mpTextChatDisable(true);
  ui = page(
    varion.WebView.create({
      url: varion.assetUrl(RESOURCE, 'ui/index.html'),
      visible: false,
    }),
  );
  ui.on('ui:ready', render);
  ui.on('ui:send', (text) => {
    setTyping(false);
    void say(text);
  });
  ui.on('ui:close', () => setTyping(false));
  emitServer('__NAME__:hello');
});

onServer('__NAME__:welcome', () => {
  if (ui) ui.view.visible = true;
  render();
});

onServer('__NAME__:chat', addLine);

varion.everyTick(() => {
  for (const piece of GTA_HUD_HIDDEN) hideHudComponentThisFrame(piece);
});

// Opening on key release keeps the initial T out of the input.
varion.on(varion.Event.keyup, (key) => {
  if (key === CHAT_KEY && !varion.isCursorVisible()) setTyping(true);
});

varion.on(varion.Event.resourceStop, () => {
  ui?.view.destroy();
  ui = null;
});
