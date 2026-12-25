import {
  McpConfig,
  ServerStatus,
  CapabilityItem,
  ResourceItem,
  PromptItem,
  CatalogEventItem,
  TaskItem,
  PendingApproval,
  AuditEventItem,
  VerificationReport,
  AuditStats,
  CircuitBreakerSnapshot,
  ClientAppStatus,
  SecretItem,
  UndoEntrySummary,
  EcosystemSource,
} from './api';
import { AsyncState, AuthState, SseStatus, asyncIdle, asyncLoading } from './machine';

export interface PlaygroundResponse {
  status: number;
  durationMs: number;
  data: any;
}

export type ExecutionState =
  | { status: 'idle'; result: PlaygroundResponse | null }
  | { status: 'running'; requestId?: string; result: PlaygroundResponse | null };

export interface PlaygroundFilters {
  tools: string;
  resources: string;
  prompts: string;
}

export type ActiveModal =
  | { kind: 'none' }
  | { kind: 'trust-access'; submitting: boolean }
  | { kind: 'server-editor'; mode: 'create' }
  | { kind: 'server-editor'; mode: 'edit'; serverName: string }
  | { kind: 'templates'; category: string; filter: string }
  | { kind: 'configure-template'; templateId: string }
  | { kind: 'profile-editor'; mode: 'create' }
  | { kind: 'profile-editor'; mode: 'edit'; profileName: string }
  | { kind: 'client-attach'; clientId: string; transport: 'stdio' | 'http'; profile?: string }
  | { kind: 'server-diagnostics'; serverName: string }
  | { kind: 'import-ecosystem'; state: AsyncState<EcosystemSource[]>; importing: boolean }
  | { kind: 'task-inspector'; taskId: string; state: AsyncState<TaskItem> }
  | { kind: 'batch-pipeline' }
  | { kind: 'audit-event'; event: AuditEventItem };

export type TabId =
  | 'overview'
  | 'servers'
  | 'playground'
  | 'tasks'
  | 'undo'
  | 'audit'
  | 'policy'
  | 'secrets'
  | 'aliases'
  | 'profiles';

export interface AuditFiltersState {
  search: string;
  status: string;
  eventType: string;
  serverId: string;
  limit: number;
  offset: number;
}

export interface BatchStepState {
  id: string;
  capability_id: string;
  argsJson: string;
  continue_on_error: boolean;
}

export interface AppState {
  configPath: string;
  config: McpConfig;
  configState: AsyncState<McpConfig>;
  auth: AuthState;
  sseStatus: SseStatus;
  serverStatuses: Record<string, ServerStatus>;
  circuitBreakers: CircuitBreakerSnapshot[];
  clients: ClientAppStatus[];
  clientFilterCategory: string;
  clientSearchQuery: string;
  secrets: SecretItem[];
  clientsCollapsed: boolean;
  capabilities: CapabilityItem[];
  capabilitiesHiddenByPolicy: number;
  resources: ResourceItem[];
  resourcesHiddenByPolicy: number;
  prompts: PromptItem[];
  promptsHiddenByPolicy: number;
  catalogEvents: CatalogEventItem[];
  tasks: TaskItem[];
  taskError: string | null;
  undoEntries: UndoEntrySummary[];
  undoError: string | null;
  undoOffset: number;
  undoTotal: number;
  undoLoading: boolean;
  taskFilterStatus: string;
  approvals: PendingApproval[];
  approvalError: string | null;
  auditEvents: AuditEventItem[];
  auditTotal: number;
  auditFilters: AuditFiltersState;
  auditStats: AuditStats | null;
  auditVerification: AsyncState<VerificationReport>;
  selectedCapabilityId: string | null;
  selectedResourceId: string | null;
  selectedPromptId: string | null;
  playgroundMode: 'tools' | 'resources' | 'prompts';
  playgroundArgs: Record<string, string>;
  playgroundFilters: PlaygroundFilters;
  playgroundAsyncTask: boolean;
  toolExecution: ExecutionState;
  resourceExecution: ExecutionState;
  promptExecution: ExecutionState;
  busyActions: string[];
  activeModal: ActiveModal;
  batchSteps: BatchStepState[];
  activeTab: TabId;
  activeProfile: string | null;
  eventLogs: Array<{ time: string; method: string; target: string; status: string; latency: string }>;
  metrics: {
    totalCatalogRequests: number;
    totalEtagHits: number;
    totalToolCalls: number;
    totalToolDurationUs: number;
  };
}

type Listener = (state: AppState) => void;

class Store {
  private state: AppState = {
    configPath: 'mcp_servers.json',
    config: { mcpServers: {} },
    configState: asyncLoading(),
    auth: { trustAdmin: false, approvalOperator: false },
    sseStatus: 'connecting',
    serverStatuses: {},
    circuitBreakers: [],
    clients: [],
    clientFilterCategory: 'all',
    clientSearchQuery: '',
    secrets: [],
    clientsCollapsed: false,
    capabilities: [],
    capabilitiesHiddenByPolicy: 0,
    resources: [],
    resourcesHiddenByPolicy: 0,
    prompts: [],
    promptsHiddenByPolicy: 0,
    catalogEvents: [],
    tasks: [],
    taskError: null,
    undoEntries: [],
    undoError: null,
    undoOffset: 0,
    undoTotal: 0,
    undoLoading: false,
    taskFilterStatus: 'all',
    approvals: [],
    approvalError: null,
    auditEvents: [],
    auditTotal: 0,
    auditFilters: {
      search: '',
      status: 'all',
      eventType: 'all',
      serverId: 'all',
      limit: 25,
      offset: 0,
    },
    auditStats: null,
    auditVerification: asyncIdle(),
    selectedCapabilityId: null,
    selectedResourceId: null,
    selectedPromptId: null,
    playgroundMode: 'tools',
    playgroundArgs: {},
    playgroundFilters: { tools: '', resources: '', prompts: '' },
    playgroundAsyncTask: false,
    toolExecution: { status: 'idle', result: null },
    resourceExecution: { status: 'idle', result: null },
    promptExecution: { status: 'idle', result: null },
    busyActions: [],
    activeModal: { kind: 'none' },
    batchSteps: [
      { id: 'step_1', capability_id: '', argsJson: '{}', continue_on_error: false },
      { id: 'step_2', capability_id: '', argsJson: '{}', continue_on_error: true }
    ],
    activeTab: 'overview',
    activeProfile: null,
    eventLogs: [],
    metrics: {
      totalCatalogRequests: 0,
      totalEtagHits: 0,
      totalToolCalls: 0,
      totalToolDurationUs: 0,
    },
  };
  private listeners: Listener[] = [];
  private batchDepth = 0;
  private batchDirty = false;

  getState(): AppState {
    return this.state;
  }

  setState(partial: Partial<AppState>) {
    this.state = { ...this.state, ...partial };
    if (this.batchDepth > 0) {
      this.batchDirty = true;
      return;
    }
    this.notify();
  }

  batch(fn: () => void) {
    this.batchDepth++;
    try {
      fn();
    } finally {
      this.batchDepth--;
      if (this.batchDepth === 0 && this.batchDirty) {
        this.batchDirty = false;
        this.notify();
      }
    }
  }

  private notify() {
    this.listeners.forEach(l => l(this.state));
  }

  subscribe(listener: Listener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  addEventLog(method: string, target: string, status: string, latency: string) {
    const time = new Date().toLocaleTimeString();
    const newLogs = [{ time, method, target, status, latency }, ...this.state.eventLogs].slice(0, 50);
    this.setState({ eventLogs: newLogs });
  }
}

export const store = new Store();


