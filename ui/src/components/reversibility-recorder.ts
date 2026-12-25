import { api } from '../api';
import type { ReversibilityConfig, ReversibilityDraft, ReversibilityDraftRequest, ReversibilityReply } from '../api';
import { RequestGate } from '../machine';
import { store } from '../state';

export function renderReversibilityRecorder(): string {
  return `<section data-reversibility-recorder data-reversibility-class="reversible" hidden style="padding-top:12px;margin-top:12px;border-top:1px solid var(--border);">
    <h4 style="font-size:12px;margin:0 0 8px;">Test and activate a draft</h4>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button type="button" class="btn btn-ghost" data-recorder="generate">Generate draft</button>
      <button type="button" class="btn btn-ghost" data-recorder="export" disabled>Export JSON</button>
      <button type="button" class="btn btn-ghost" data-recorder="record" disabled>Run isolated test</button>
      <button type="button" class="btn btn-primary" data-recorder="activate" disabled>Activate tested contract</button>
    </div>
    <div data-recorder="preview" hidden style="margin-top:10px;">
      <p data-recorder="target" class="text-dim" style="font-size:11px;margin:0 0 8px;"></p>
      <label style="display:flex;gap:8px;font-size:12px;align-items:flex-start;">
        <input type="checkbox" data-recorder="confirm">
        Confirm one forward call and cleanup on this test target.
      </label>
    </div>
    <p data-recorder="status" role="status" class="text-dim" style="font-size:11px;margin:8px 0 0;"></p>
  </section>`;
}

interface Candidate {
  alias: string;
  request: ReversibilityDraftRequest;
  profile?: string;
}

function getCandidate(form: HTMLFormElement, read: () => { contract?: ReversibilityConfig | null; errors: Map<string, string> }): Candidate {
  const { contract, errors } = read();
  const value = (id: string) => form.querySelector<HTMLInputElement>(`#${id}`)?.value.trim() || '';
  if (errors.size) throw new Error(errors.values().next().value);
  if (contract?.class !== 'reversible' || !contract.ttlSecs || !contract.preSnapshot
      || !contract.preUndoCheck || !contract.inverse || !contract.testTarget) {
    throw new Error('Set an undo window, snapshot, drift check, inverse, and isolated test target.');
  }
  return {
    alias: value('alias-name'),
    profile: store.getState().activeProfile || undefined,
    request: {
      forward: value('alias-target'), ttlSecs: contract.ttlSecs, preSnapshot: contract.preSnapshot,
      inverse: contract.inverse, preUndoCheck: contract.preUndoCheck, testTarget: contract.testTarget,
    },
  };
}

export function bindReversibilityRecorder(
  form: HTMLFormElement,
  read: () => { contract?: ReversibilityConfig | null; errors: Map<string, string> },
  onSaved: () => Promise<void>,
) {
  const container = form.querySelector<HTMLElement>('[data-reversibility-recorder]');
  if (container) new Recorder(container, () => getCandidate(form, read), onSaved).attach(form);
}

interface DraftSnapshot {
  fingerprint: string;
  draft: ReversibilityDraft;
  confirmationToken: string;
  testForward: string;
  targetSummary: string;
}

type RecorderState =
  | { phase: 'idle'; status: string }
  | { phase: 'generating'; fingerprint: string; status: string }
  | ({ phase: 'draft_ready'; confirmed: boolean; status: string } & DraftSnapshot)
  | ({ phase: 'recording'; status: string } & DraftSnapshot)
  | ({ phase: 'test_passed'; reviewToken: string; confirmed: boolean; status: string } & DraftSnapshot)
  | ({ phase: 'activating'; reviewToken: string; status: string } & DraftSnapshot);

type Action = 'generate' | 'record' | 'activate';

function isWorking(state: RecorderState): boolean {
  return state.phase === 'generating' || state.phase === 'recording' || state.phase === 'activating';
}

function hasDraft(state: RecorderState): state is Extract<RecorderState, DraftSnapshot> {
  return state.phase !== 'idle' && state.phase !== 'generating';
}

function formatTargetSummary(candidate: Candidate, testForward: string): string {
  const test = candidate.request.testTarget;
  const fields = Object.keys(test.args).map(key => `${key}: [REDACTED]`).join(', ');
  return `Target: ${test.server} · Forward: ${testForward} · Arguments: ${fields || 'none'}`;
}

class Recorder {
  private state: RecorderState = { phase: 'idle', status: '' };
  private gate = new RequestGate();

  constructor(
    private container: HTMLElement,
    private candidate: () => Candidate,
    private onSaved: () => Promise<void>,
  ) {}

  attach(form: HTMLFormElement) {
    for (const action of ['generate', 'record', 'activate'] as const) {
      this.control(action).addEventListener('click', () => void this.run(action));
    }
    this.control('export').addEventListener('click', () => this.exportCurrent());
    this.confirmation.addEventListener('change', () => {
      if (this.state.phase === 'draft_ready' || this.state.phase === 'test_passed') {
        this.transition({ ...this.state, confirmed: this.confirmation.checked });
      }
    });
    form.addEventListener('input', event => {
      if (event.target === this.confirmation) return;
      if (this.state.phase !== 'idle') {
        this.gate.invalidate();
        this.transition({ phase: 'idle', status: 'Inputs changed. Generate a fresh draft.' });
      }
    });
    form.addEventListener('alias-form-reset', () => {
      this.gate.invalidate();
      this.transition({ phase: 'idle', status: '' });
    });
    this.render();
  }

  private transition(next: RecorderState) {
    this.state = next;
    this.render();
  }

  private exportCurrent() {
    if (!hasDraft(this.state)) return;
    try {
      const candidate = this.candidate();
      if (JSON.stringify(candidate) !== this.state.fingerprint) {
        this.transition({ phase: 'idle', status: 'Inputs changed. Generate a fresh draft.' });
        return;
      }
      downloadDraft(this.state.draft.contract);
    } catch {
      this.transition({ phase: 'idle', status: 'Inputs changed. Generate a fresh draft.' });
    }
  }

  private control<T extends HTMLElement = HTMLElement>(name: string): T {
    return this.container.querySelector<T>(`[data-recorder="${name}"]`)!;
  }

  private get confirmation() {
    return this.control<HTMLInputElement>('confirm');
  }

  private render() {
    const working = isWorking(this.state);
    const draftPresent = hasDraft(this.state);
    const confirmed = this.state.phase === 'draft_ready' || this.state.phase === 'test_passed'
      ? this.state.confirmed
      : false;

    this.control<HTMLButtonElement>('generate').disabled = working;
    this.control<HTMLButtonElement>('export').disabled = working || !draftPresent;
    this.control<HTMLButtonElement>('record').disabled = working || !draftPresent || !confirmed;
    this.control<HTMLButtonElement>('activate').disabled = working || this.state.phase !== 'test_passed';
    this.control('preview').hidden = !draftPresent;
    this.confirmation.checked = confirmed;
    this.confirmation.disabled = working;
    this.control('target').textContent = hasDraft(this.state) ? this.state.targetSummary : '';
    this.control('status').textContent = this.state.status;
  }

  private async run(action: Action) {
    if (isWorking(this.state)) return;

    let candidate: Candidate;
    try {
      candidate = this.candidate();
    } catch (error) {
      this.transition({ ...this.state, status: error instanceof Error ? error.message : 'The recorder request failed.' });
      return;
    }

    const fingerprint = JSON.stringify(candidate);
    if (action !== 'generate') {
      if (!hasDraft(this.state) || this.state.fingerprint !== fingerprint) {
        this.transition({ phase: 'idle', status: 'Inputs changed. Generate a fresh draft.' });
        return;
      }
    }

    const token = this.gate.next();
    const prev = this.state;

    if (action === 'generate') {
      this.transition({ phase: 'generating', fingerprint, status: 'Validating draft…' });
    } else if (action === 'record') {
      if ((prev.phase !== 'draft_ready' && prev.phase !== 'test_passed') || !prev.confirmed) {
        this.transition({ ...prev, status: 'Confirm the isolated test first.' });
        return;
      }
      this.transition({
        phase: 'recording',
        fingerprint: prev.fingerprint,
        draft: prev.draft,
        confirmationToken: prev.confirmationToken,
        testForward: prev.testForward,
        targetSummary: prev.targetSummary,
        status: 'Running isolated test…',
      });
    } else {
      if (prev.phase !== 'test_passed') {
        this.transition({ ...prev, status: 'Pass the isolated test before activating.' });
        return;
      }
      this.transition({
        phase: 'activating',
        fingerprint: prev.fingerprint,
        draft: prev.draft,
        confirmationToken: prev.confirmationToken,
        testForward: prev.testForward,
        targetSummary: prev.targetSummary,
        reviewToken: prev.reviewToken,
        status: 'Activating tested contract…',
      });
    }

    try {
      const response = await sendRequest(candidate, action, prev);
      if (!this.gate.isCurrent(token)) return;
      if (!response.ok) throw new Error(replyError(response));

      if (action === 'activate') {
        await this.onSaved();
        if (this.gate.isCurrent(token)) {
          this.transition({ phase: 'idle', status: 'Tested contract saved.' });
        }
        return;
      }

      if (JSON.stringify(this.candidate()) !== fingerprint) {
        this.transition({ phase: 'idle', status: 'Inputs changed. Generate a fresh draft.' });
        return;
      }
      if (!response.draft) throw new Error('The daemon did not return a draft.');

      const confirmationToken = response.confirmationToken ?? (hasDraft(prev) ? prev.confirmationToken : '');
      const testForward = response.testForward ?? (hasDraft(prev) ? prev.testForward : '');
      const snapshot: DraftSnapshot = {
        fingerprint,
        draft: response.draft,
        confirmationToken,
        testForward,
        targetSummary: formatTargetSummary(candidate, testForward),
      };

      if (response.reviewToken) {
        this.transition({
          phase: 'test_passed',
          ...snapshot,
          reviewToken: response.reviewToken,
          confirmed: false,
          status: 'Test passed. Cleanup restored the starting state. Activate the reviewed contract when ready.',
        });
      } else {
        this.transition({
          phase: 'draft_ready',
          ...snapshot,
          confirmed: false,
          status: 'Draft validated. Review the target and confirm before starting the test.',
        });
      }
    } catch (error) {
      if (!this.gate.isCurrent(token)) return;
      const message = error instanceof Error ? error.message : 'The recorder request failed.';
      if (action === 'record') {
        this.transition({ phase: 'idle', status: message });
      } else if (action === 'activate' && prev.phase === 'test_passed') {
        this.transition({ ...prev, status: message });
      } else {
        this.transition({ ...prev, status: message });
      }
    }
  }
}

function sendRequest(candidate: Candidate, action: Action, state: RecorderState): Promise<ReversibilityReply> {
  if (action === 'generate') return api.reversibility('draft', candidate.request, candidate.profile);
  if (!hasDraft(state)) throw new Error('Generate a draft first.');
  const payload = { draft: candidate.request, revisions: state.draft.revisions };
  if (action === 'record') {
    return api.reversibility('record', { ...payload, confirmationToken: state.confirmationToken, confirmed: true }, candidate.profile);
  }
  if (state.phase !== 'test_passed') throw new Error('Pass the isolated test before activating.');
  return api.reversibility('activate', { ...payload, reviewToken: state.reviewToken, alias: candidate.alias }, candidate.profile);
}

function replyError(response: ReversibilityReply): string {
  const detail = typeof response.error === 'string' ? response.error : response.error?.message;
  const result = response.result?.error_code;
  if (result === 'UNDO_TEST_FORWARD_OUTCOME_UNKNOWN') {
    return 'The test action may have taken effect. Check and reset the test fixture before another run.';
  }
  return detail || (result ? `Test failed (${result}). Check the test fixture state.` : 'The recorder request failed.');
}

function downloadDraft(contract: ReversibilityConfig) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(contract, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'reversibility-draft.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
