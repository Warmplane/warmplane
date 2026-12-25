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
} from './api';
import { AsyncState, AuthState, SseStatus, asyncLoading } from './machine';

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
  auditSelectedEvent: AuditEventItem | null;
  auditStats: AuditStats | null;
  auditVerification: VerificationReport | null;
  selectedCapabilityId: string | null;
  selectedResourceId: string | null;
  selectedPromptId: string | null;
  playgroundMode: 'tools' | 'resources' | 'prompts';
  playgroundArgs: Record<string, string>;
  isExecuting: boolean;
  playgroundAsyncTask: boolean;
  activeRequestId: string | null;
  isBatchModalOpen: boolean;
  batchSteps: BatchStepState[];
  activeTab: TabId;
  activeProfile: string | null;
  eventLogs: Array<{ time: string; method: string; target: string; status: string; latency: string }>;
  executionResult: { status: number; durationMs: number; data: any } | null;
  resourceReadResult: { status: number; durationMs: number; data: any } | null;
  promptGetResult: { status: number; durationMs: number; data: any } | null;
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
    auditSelectedEvent: null,
    auditStats: null,
    auditVerification: null,
    selectedCapabilityId: null,
    selectedResourceId: null,
    selectedPromptId: null,
    playgroundMode: 'tools',
    playgroundArgs: {},
    isExecuting: false,
    playgroundAsyncTask: false,
    activeRequestId: null,
    isBatchModalOpen: false,
    batchSteps: [
      { id: 'step_1', capability_id: '', argsJson: '{}', continue_on_error: false },
      { id: 'step_2', capability_id: '', argsJson: '{}', continue_on_error: true }
    ],
    activeTab: 'overview',
    activeProfile: null,
    eventLogs: [],
    executionResult: null,
    resourceReadResult: null,
    promptGetResult: null,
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


