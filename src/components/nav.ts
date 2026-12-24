/* Lists shared by the header, the footer and the gallery pages. */
import type { RoleId } from '@/lib/types';
import type { IconName } from './ui/Icon';

export const ROLE_ICONS: Record<RoleId, IconName> = { frontend: 'browser', backend: 'server', fullstack: 'stack2', mobile: 'deviceMobile', devops: 'cloud', data: 'database', qa: 'bug', security: 'shieldCheck', design: 'palette', pm: 'clipboardList' };
export const TOOLS = [['compare', 'arrowsExchange'], ['tracker', 'layoutKanban'], ['calculator', 'calculator']] as const;
export const SUPPORT_LINKS = [['GitHub Sponsors', 'https://github.com/sponsors/dawidolko', 'brandGithub'], ['Buy Coffee', 'https://buycoffee.to/dawidolko', 'coffee']] as const;
