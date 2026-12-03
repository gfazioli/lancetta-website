import type { ReactNode } from 'react';
import { Group } from '@mantine/core';
import {
  IconBook2,
  IconBulb,
  IconRocket,
  IconLayoutNavbar,
  IconDeviceDesktop,
  IconLayoutDashboard,
  IconAppWindow,
  IconEye,
  IconTrash,
  IconMap2,
  IconSettings,
  IconLock,
  IconHelpCircle,
  IconAlertTriangle,
  IconBellRinging,
  IconTerminal2,
  IconTools,
  IconNote,
  IconClockPause,
  IconHourglassHigh,
  IconCalendarStats,
  IconCommand,
  IconCpu,
  IconBooks,
} from '@tabler/icons-react';

// Sidebar entry with a leading icon. The icon inherits `currentColor`, so it
// tracks the link's active/hover colour automatically — which is why the label
// stays a bare string (a Mantine `Text` would impose its own colour token and
// break that inheritance).
function nav(Icon: typeof IconBook2, label: string, color?: string): { title: ReactNode } {
  return {
    title: (
      <Group component="span" gap={8} wrap="nowrap" align="center">
        <Icon
          size={16}
          stroke={1.8}
          color={color ? `var(--mantine-color-${color}-6)` : undefined}
        />
        {label}
      </Group>
    ),
  };
}

export default {
  index: nav(IconBook2, 'Introduction', 'lancetta'),
  '---get-started': { type: 'separator', title: 'Get Started' },
  'getting-started': nav(IconRocket, 'Getting Started', 'orange'),
  // What Lancetta is for comes before the surfaces that show it (0.50.0).
  suggestions: nav(IconBulb, 'Suggestions', 'yellow'),
  'the-menu': nav(IconLayoutNavbar, 'The Panel', 'teal'),
  'the-notch': nav(IconDeviceDesktop, 'The Notch', 'violet'),
  widgets: nav(IconLayoutDashboard, 'Desktop widgets', 'cyan'),
  'the-window': nav(IconAppWindow, 'The Window', 'cyan'),
  maintenance: nav(IconTools, 'Maintenance', 'lime'),
  sessions: nav(IconNote, 'Sessions', 'grape'),
  alerts: nav(IconBellRinging, 'Alerts', 'pink'),
  raycast: nav(IconCommand, 'Raycast extension', 'violet'),
  '---how-it-works': { type: 'separator', title: 'How it works' },
  'how-it-reads': nav(IconEye, 'How it reads each agent', 'blue'),
  memory: nav(IconTrash, 'Processes left behind', 'indigo'),
  '---guides': { type: 'separator', title: 'Guides' },
  'claude-code-usage-limit': nav(IconClockPause, 'Claude Code limit reached', 'orange'),
  'codex-rate-limit': nav(IconHourglassHigh, 'Codex rate limit', 'teal'),
  'claude-plan-usage-this-week': nav(IconCalendarStats, 'Claude plan this week', 'violet'),
  'claude-code-slow-memory': nav(IconCpu, 'Slow or heavy Claude Code', 'red'),
  glossary: nav(IconBooks, 'Glossary', 'blue'),
  '---reference': { type: 'separator', title: 'Reference' },
  settings: nav(IconSettings, 'Settings'),
  'command-line': nav(IconTerminal2, 'Command line'),
  privacy: nav(IconLock, 'Privacy'),
  troubleshooting: nav(IconAlertTriangle, 'Troubleshooting', 'red'),
  '---resources': { type: 'separator', title: 'Resources' },
  roadmap: nav(IconMap2, 'What’s next', 'grape'),
  faq: nav(IconHelpCircle, 'FAQ', 'lancetta'),
  'release-notes': '',
  // Reached from the footer's last line on every page, never from the sidebar.
  legal: { display: 'hidden', theme: { pagination: false } },
  terms: { display: 'hidden', theme: { pagination: false } },
};
