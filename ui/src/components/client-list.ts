import type { ClientAppStatus } from '../api';
import { escapeHtml } from '../escape';
import type { AppState } from '../state';

export function filterClientApps(state: AppState, includeConfigPath = false): ClientAppStatus[] {
  const clients = state.clients || [];
  const currentCategory = state.clientFilterCategory || 'all';
  const searchQuery = (state.clientSearchQuery || '').toLowerCase().trim();

  return clients.filter(c => {
    if (searchQuery) {
      const fields = includeConfigPath
        ? [c.name, c.id, c.category, c.config_path]
        : [c.name, c.id, c.category];
      if (!fields.some(value => value.toLowerCase().includes(searchQuery))) return false;
    }
    if (currentCategory === 'connected') return c.is_attached;
    if (currentCategory === 'ready') return c.config_exists || c.app_installed;
    if (currentCategory === 'ides') {
      const cat = c.category.toLowerCase();
      return cat.includes('ide') || cat.includes('extension');
    }
    if (currentCategory === 'agents') {
      const cat = c.category.toLowerCase();
      return cat.includes('agent') || cat.includes('cli') || cat.includes('platform');
    }
    return true;
  });
}

export function renderClientProfileOptions(
  client: ClientAppStatus,
  profiles: string[],
  activeProfile: string | null,
  prefix = '',
): string {
  return profiles
    .map(p => `<option value="${escapeHtml(p)}" ${activeProfile === p || client.attached_profile === p ? 'selected' : ''}>${prefix}${escapeHtml(p)}</option>`)
    .join('');
}

export function clientTransportLabel(client: ClientAppStatus): 'HTTP' | 'stdio' {
  return client.attached_transport === 'http' ? 'HTTP' : 'stdio';
}
