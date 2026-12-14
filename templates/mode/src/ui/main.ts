import { emitClient, inGame, onClient, simulate } from './net';
import {
  appendLine,
  CHAT_MAX_LENGTH,
  chatText,
  type ChatLine,
  type UiState,
} from '../shared/events';

const LINES_SHOWN = 7;

const element = (id: string) => document.getElementById(id) as HTMLElement;
const message = element('message') as HTMLInputElement;
const clock = (at: number) =>
  new Date(at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
const keyOf = (line: ChatLine) => `${line.at}|${line.from}|${line.text}`;

function piece(tag: string, text: string): HTMLElement {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function lineOf(line: ChatLine, isNew: boolean): HTMLElement {
  const item = document.createElement('li');
  item.append(piece('time', clock(line.at)));
  if (line.from) item.append(piece('b', `${line.from}:`));
  else item.classList.add('server');
  if (isNew) item.classList.add('is-new');
  item.append(piece('span', line.text));
  return item;
}

let typing = false;
let lastShown: string | null = null;

function render(state: UiState): void {
  const hud = element('hud');
  hud.hidden = false;
  hud.classList.toggle('is-typing', state.typing);

  const shown = state.lines.slice(-LINES_SHOWN);
  const seen = lastShown === null ? shown.length : shown.map(keyOf).lastIndexOf(lastShown) + 1;
  const lines = element('lines');
  lines.replaceChildren(...shown.map((line, index) => lineOf(line, index >= seen)));
  // Wrapped messages may take up more than one row.
  while (lines.scrollHeight > lines.clientHeight && lines.childElementCount > 1) {
    lines.firstElementChild?.remove();
  }
  lastShown = shown.length ? keyOf(shown[shown.length - 1]) : '';

  if (state.typing !== typing) {
    typing = state.typing;
    message.value = '';
    if (typing) message.focus();
    else message.blur();
  }
}

message.maxLength = CHAT_MAX_LENGTH;
message.placeholder = 'Write a message...';

onClient('ui:state', render);
emitClient('ui:ready');

// Only the standalone preview needs a local message history.
const showPreview = inGame ? null : createPreview();

function createPreview() {
  let lines: ChatLine[] = [{ at: Date.now(), from: '', text: 'Welcome, Player!' }];
  return (typing: boolean, text = '') => {
    const said = chatText(text);
    if (said) lines = appendLine(lines, { at: Date.now(), from: 'Player', text: said });
    simulate('ui:state', { lines, typing });
  };
}

element('say').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = message.value.trim();
  if (text) emitClient('ui:send', text);
  else emitClient('ui:close');
  showPreview?.(false, text);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !typing) return;
  emitClient('ui:close');
  showPreview?.(false);
});

if (showPreview) {
  document.body.style.background = '#3a4048';
  document.body.style.minHeight = '100vh';
  showPreview(false);
  document.addEventListener('keyup', (event) => {
    if (event.key.toLowerCase() === 't' && !typing) showPreview(true);
  });
}
