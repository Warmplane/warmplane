import { api, type ToolPinDefinition, type ToolPinReview } from '../api';
import { escapeHtml } from '../escape';
import { RequestGate } from '../machine';
import { store } from '../state';

const statusLabels: Record<ToolPinReview['status'], string> = {
  missing: 'Approval needed',
  matching: 'Approved',
  changed: 'Definition changed',
  unavailable: 'Unavailable',
};

type ToolPinsState =
  | { phase: 'idle'; pins: ToolPinReview[]; message: string }
  | { phase: 'loading'; pins: ToolPinReview[]; message: string }
  | { phase: 'ready'; pins: ToolPinReview[]; message: string }
  | { phase: 'approving'; pins: ToolPinReview[]; approvingIndex: number; message: string }
  | { phase: 'error'; pins: ToolPinReview[]; message: string };

const IDLE_MESSAGE = 'Load definitions for servers with tool pinning enabled.';

function definition(label: string, value: ToolPinDefinition | null): string {
  const rendered = value ? JSON.stringify(value.value, null, 2) : 'No definition available';
  return `
    <div class="tool-pin-definition">
      <strong>${label}</strong>
      ${value ? '<code>' + escapeHtml(value.digest) + '</code>' : ''}
      <pre tabindex="0">${escapeHtml(rendered)}</pre>
    </div>
  `;
}

function pinReview(pin: ToolPinReview, index: number, busy: boolean): string {
  const canApprove = pin.tool && pin.current && pin.status !== 'matching';
  return `
    <details class="tool-pin-review">
      <summary><code>${escapeHtml(pin.server)}${pin.tool ? ' / ' + escapeHtml(pin.tool) : ''}</code>
        <span class="tool-pin-status" data-status="${escapeHtml(pin.status)}">${statusLabels[pin.status]}</span>
      </summary>
      <div class="tool-pin-comparison">
        ${definition('Observed definition', pin.current)}
        ${definition('Approved definition', pin.approved)}
      </div>
      ${canApprove ? `<button type="button" class="btn btn-primary" data-approve-pin="${index}" ${busy ? 'disabled' : ''}>Approve this definition</button>` : ''}
    </details>
  `;
}

export function mountToolPinReview(panel: HTMLElement) {
  panel.innerHTML = `
    <h2 class="stat-label">Tool definition pins</h2>
    <form class="trust-auth-form">
      <button class="btn btn-ghost" type="submit">Load definitions</button>
    </form>
    <p class="tool-pin-feedback" role="status" aria-live="polite">${IDLE_MESSAGE}</p>
    <div class="tool-pin-list"></div>
  `;
  const form = panel.querySelector<HTMLFormElement>('form')!;
  const loadButton = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const feedback = panel.querySelector<HTMLElement>('[role="status"]')!;
  const list = panel.querySelector<HTMLElement>('.tool-pin-list')!;
  const gate = new RequestGate();
  let state: ToolPinsState = { phase: 'idle', pins: [], message: IDLE_MESSAGE };
  let lastTrustAdmin = store.getState().auth.trustAdmin;

  function render() {
    const busy = state.phase === 'loading' || state.phase === 'approving';
    if (busy) panel.setAttribute('aria-busy', 'true');
    else panel.removeAttribute('aria-busy');
    loadButton.disabled = busy;
    feedback.textContent = state.message;
    list.innerHTML = state.pins.map((pin, index) => pinReview(pin, index, busy)).join('');
  }

  function transition(next: ToolPinsState) {
    state = next;
    render();
  }

  async function loadDefinitions(overrideMessage?: string) {
    const token = gate.next();
    transition({ phase: 'loading', pins: overrideMessage ? state.pins : [], message: overrideMessage ? state.message : 'Loading definitions…' });
    try {
      const result = await api.listToolPins();
      if (!gate.isCurrent(token)) return;
      const pins = result.pins ?? [];
      if (result.error) {
        transition({ phase: 'error', pins, message: result.error });
        return;
      }
      const message = overrideMessage
        ?? (pins.length ? `${pins.length} definitions and server statuses loaded.` : 'No tool definitions are awaiting review.');
      transition({ phase: 'ready', pins, message });
    } catch {
      if (!gate.isCurrent(token)) return;
      transition({ phase: 'error', pins: [], message: 'Could not reach Warmplane. Load definitions again when the daemon is available.' });
    }
  }

  async function approvePin(index: number) {
    if (state.phase === 'loading' || state.phase === 'approving') return;
    const pin = state.pins[index];
    if (!pin?.tool || !pin.current) return;
    const token = gate.next();
    const approval = { server: pin.server, tool: pin.tool, digest: pin.current.digest };
    transition({ phase: 'approving', pins: state.pins, approvingIndex: index, message: 'Saving approval…' });
    try {
      const result = await api.approveToolPin(approval);
      if (!gate.isCurrent(token)) return;
      await loadDefinitions(result.error ?? 'Definition approved.');
    } catch {
      if (!gate.isCurrent(token)) return;
      transition({ phase: 'error', pins: state.pins, message: 'Could not reach Warmplane. Load definitions again when the daemon is available.' });
    }
  }

  const unsubscribe = store.subscribe(appState => {
    if (!panel.isConnected) {
      unsubscribe();
      return;
    }
    if (appState.auth.trustAdmin === lastTrustAdmin) return;
    lastTrustAdmin = appState.auth.trustAdmin;
    gate.invalidate();
    if (lastTrustAdmin) {
      void loadDefinitions();
    } else {
      transition({ phase: 'idle', pins: [], message: IDLE_MESSAGE });
    }
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (state.phase === 'loading' || state.phase === 'approving') return;
    void loadDefinitions();
  });

  list.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLButtonElement>('[data-approve-pin]');
    if (!button) return;
    void approvePin(Number(button.dataset.approvePin));
  });

  if (lastTrustAdmin) void loadDefinitions();
}
