export type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading'; data?: T }
  | { status: 'ready'; data: T }
  | { status: 'error'; error: string; data?: T };

export function asyncIdle<T>(): AsyncState<T> {
  return { status: 'idle' };
}

export function asyncLoading<T>(data?: T): AsyncState<T> {
  return data === undefined ? { status: 'loading' } : { status: 'loading', data };
}

export function asyncReady<T>(data: T): AsyncState<T> {
  return { status: 'ready', data };
}

export function asyncError<T>(error: string, data?: T): AsyncState<T> {
  return data === undefined ? { status: 'error', error } : { status: 'error', error, data };
}

export function isAsyncReady<T>(state: AsyncState<T>): state is { status: 'ready'; data: T } {
  return state.status === 'ready';
}

export class RequestGate {
  private epoch = 0;

  next(): number {
    return ++this.epoch;
  }

  invalidate(): void {
    this.epoch++;
  }

  current(): number {
    return this.epoch;
  }

  isCurrent(token: number): boolean {
    return token === this.epoch;
  }
}

export interface AuthState {
  trustAdmin: boolean;
  approvalOperator: boolean;
}

export type SseStatus = 'connecting' | 'open' | 'degraded';
