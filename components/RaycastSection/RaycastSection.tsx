'use client';

import type { CSSProperties, ReactNode } from 'react';
import {
  IconArrowRight,
  IconChartBar,
  IconCommand,
  IconCpu,
  IconGauge,
  IconNote,
  IconSparkles,
} from '@tabler/icons-react';
import { Anchor, Button, Container, Text, ThemeIcon } from '@mantine/core';
import NextImage from 'next/image';
import Link from 'next/link';
import { Reveal, revealItem } from '../Motion/Reveal';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import classes from '../Welcome/Welcome.module.css';

/*
 * The Raycast extension (in the Store since 2026-12-03), drawn as what a
 * Raycast user recognises at a glance: a launcher list with "lancetta" typed
 * in it, whose rows are the extension's real commands and link to their part
 * of /docs/raycast. Beside it, two of the Store's own screenshots, cut to the
 * window, so this page and the Store page show the same thing.
 *
 * It sits after "Built for macOS" on purpose: the decisions lead the page, and
 * Raycast is one more place the app shows them, not a reason to use it. Every
 * row says only what the extension's README says it does; the home page names
 * no version of Lancetta and no mechanism (docs/content.md), the docs page
 * does. What the extension needs is what /docs/raycast says, and the test holds
 * the two together.
 *
 * No `.module.css` of its own: a new component on the home page is styled
 * through its host's module (AGENTS.md), so its rules are the `raycast*` ones
 * at the end of Welcome.module.css.
 */

const STORE = 'https://www.raycast.com/Undolog/lancetta';

interface Row {
  title: string;
  body: ReactNode;
  /** The row's name for a screen reader, where its body holds a key cap. */
  label?: string;
  icon: typeof IconGauge;
  /** A Mantine colour. Teal and orange keep their meaning: Codex and Claude Code. */
  color: string;
  href: string;
}

const key = <kbd className={classes.raycastKey}>↵</kbd>;

const commands: Row[] = [
  {
    title: 'Show Quota',
    body: (
      <>
        What Lancetta suggests, and each window with its reset. {key} on a window draws its chart.
      </>
    ),
    label:
      'Show Quota: what Lancetta suggests, and each window with its reset. Press Return on a window to draw its chart.',
    icon: IconGauge,
    color: 'blue',
    href: '/docs/raycast#show-quota',
  },
  {
    title: 'Agent Sessions',
    body: <>The sessions working, and the ones waiting on you. {key} opens one in your terminal.</>,
    label:
      'Agent Sessions: the sessions working, and the ones waiting on you. Press Return to open one in your terminal.',
    icon: IconNote,
    color: 'grape',
    href: '/docs/raycast#agent-sessions',
  },
  {
    title: 'Token Usage',
    body: 'Claude Code’s tokens, per day and per project.',
    icon: IconChartBar,
    color: 'orange',
    href: '/docs/raycast#token-usage',
  },
  {
    title: 'Codex Processes',
    body: 'What Codex left running, and the memory it holds. Reclaiming it stays in the app.',
    icon: IconCpu,
    color: 'teal',
    href: '/docs/raycast#codex-processes',
  },
];

const ask: Row = {
  title: '@lancetta',
  body: 'Ask in your own words: “Which agent sessions are waiting on me?” Every tool is read-only.',
  icon: IconSparkles,
  color: 'violet',
  href: '/docs/raycast#ask-lancetta',
};

function LauncherRow({ row, index }: { row: Row; index: number }) {
  return (
    // The reveal's delay rides on the <li>, the row's colour on the link inside:
    // `revealItem` brings a `style` of its own, and the two must not overwrite.
    <li {...revealItem('rise', 120 + index * 70)}>
      <Link
        href={row.href}
        className={classes.raycastRow}
        data-selected={index === 0 || undefined}
        aria-label={row.label}
        style={{ '--row-color': `var(--mantine-color-${row.color}-6)` } as CSSProperties}
      >
        <ThemeIcon
          variant="light"
          color={row.color}
          size={36}
          radius={8}
          className={classes.raycastRowIcon}
          aria-hidden
        >
          <row.icon size={20} />
        </ThemeIcon>
        <span>
          <span className={classes.raycastRowTitle}>{row.title}</span>
          <span className={classes.raycastRowBody}>{row.body}</span>
        </span>
        <IconArrowRight size={16} className={classes.raycastRowGo} aria-hidden />
      </Link>
    </li>
  );
}

export function RaycastSection() {
  return (
    <Container id="raycast" size="lg" py={80}>
      <SectionHeading
        eyebrow="In Raycast"
        title="Lancetta, from the keyboard."
        lead="If Raycast is where you work, Lancetta is there too. A free extension puts what the app says to do next, the windows it rests on and the sessions waiting on you in your launcher."
      />

      <div className={classes.raycastStage}>
        {/* Three sibling reveal scopes, none nested: on a phone the stage is
            more than a screen tall, and one scope would play the windows and the
            foot unseen. The launcher is a scope and a rise item, its rows its items. */}
        <Reveal variant="rise" className={classes.raycastList}>
          {/* A picture of a search field, not a field: the lead says what it says. */}
          <div className={classes.raycastSearch} aria-hidden>
            <NextImage src="/icon-64x64.png" width={22} height={22} alt="" />
            <span>lancetta</span>
            <span className={classes.raycastCaret} />
            <span className={classes.raycastSearchHint}>Raycast Store · Free</span>
          </div>

          <Text component="p" id="raycast-commands" className={classes.raycastGroup}>
            Commands
          </Text>
          <ul className={classes.raycastRows} aria-labelledby="raycast-commands">
            {commands.map((row, i) => (
              <LauncherRow key={row.title} row={row} index={i} />
            ))}
          </ul>

          <Text component="p" id="raycast-ai" className={classes.raycastGroup}>
            Raycast AI
          </Text>
          <ul className={classes.raycastRows} aria-labelledby="raycast-ai">
            <LauncherRow row={ask} index={commands.length} />
          </ul>
        </Reveal>

        <Reveal variant="right" className={classes.raycastShots}>
          <NextImage
            data-layer="back"
            className={classes.raycastShot}
            src="/screenshot-raycast-sessions.png"
            width={1500}
            height={950}
            sizes="(max-width: 48em) 1px, (max-width: 62em) calc(50vw - 49px), 496px"
            alt="Lancetta’s Agent Sessions command in Raycast: the sessions waiting on you first, each with its name, its folder, its agent and how long it has waited, then the ones still working"
          />
          <NextImage
            data-layer="front"
            className={classes.raycastShot}
            src="/screenshot-raycast-quota-chart.png"
            width={1500}
            height={950}
            sizes="(max-width: 48em) calc(100vw - 58px), (max-width: 62em) calc(50vw - 49px), 543px"
            alt="Lancetta’s Show Quota command in Raycast: its suggestions first, then each agent’s windows with what is used; beside the list, Lancetta’s chart of the selected week: the climb so far, last week dotted, and under it the window’s dates, what is used, when it resets and how many readings it rests on"
          />
        </Reveal>

        <Reveal variant="rise" className={classes.raycastFoot}>
          <Button
            component="a"
            href={STORE}
            target="_blank"
            rel="noopener"
            radius="xl"
            size="md"
            leftSection={<IconCommand size={18} />}
            className={classes.raycastInstall}
          >
            Install from the Raycast Store
          </Button>
          <div className={classes.raycastNeeds}>
            <p>
              <strong>A companion to the app, not a replacement.</strong> It shows what Lancetta
              reads on your Mac and never asks Claude or Codex itself, so it spends nothing of your
              quota.
            </p>
            <p>
              It needs Raycast 2, on macOS Tahoe with Apple silicon, and Raycast Pro only to ask
              @lancetta. It also needs the free Lancetta app, up to date: keep it running, so the
              numbers stay fresh.{' '}
              <Anchor component={Link} href="/download" inherit>
                Download for macOS&nbsp;→
              </Anchor>
            </p>
          </div>
          <Text component="p" className={classes.raycastAside}>
            Don’t have Raycast?{' '}
            <Anchor
              href="https://raycast.com/?via=undolog"
              target="_blank"
              rel="sponsored noopener"
            >
              Get Raycast
            </Anchor>
            <br />
            <span className={classes.raycastAffiliate}>Affiliate link</span>
          </Text>
        </Reveal>
      </div>
    </Container>
  );
}
