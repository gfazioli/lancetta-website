'use client';

import { useEffect } from 'react';
import { IconBrandGithub, IconPackage, IconRocket } from '@tabler/icons-react';
import {
  Alert,
  Anchor,
  Badge,
  Button,
  Group,
  Loader,
  Skeleton,
  Stack,
  Text,
  Timeline,
  TimelineItem,
  Typography,
} from '@mantine/core';
import config from '@/config';
import { TOC_REFRESH_EVENT } from '@/lib/docs/routes';
import { copyFromButton } from './copy-button';
import { useReleaseNotes, type Release } from './use-release-notes';
import classes from './ReleaseNotes.module.css';

/**
 * A release's line in the page's table of contents: `v0.70.0 - Nov, 2026`. The
 * month of the date the timeline shows beside it, for the same reasons
 * (`formatReleaseDate`): published, not created, and in UTC.
 */
function tocLabel(release: Release): string {
  const month = new Date(release.published_at ?? release.created_at)
    .toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
    .replace(' ', ', ');
  return `${release.tag_name} - ${month}`;
}

/**
 * What the page says while there is nothing to list. Tied to `config.app.released`
 * so the sentence changes by itself the day the first build ships: before it, the
 * honest state is "not yet", not a spinner.
 */
export function NoReleasesYet() {
  return (
    <Alert
      my={32}
      icon={<IconRocket size={18} />}
      title={config.app.released ? 'No release notes yet' : 'Nothing released yet'}
      color="lancetta"
      variant="light"
    >
      {config.app.released ? (
        <Text size="sm">
          The first release is out, but its notes have not been published on GitHub yet. They appear
          here the moment they are.
        </Text>
      ) : (
        <Text size="sm">
          Lancetta v{config.app.version} is still being built. The{' '}
          <Anchor href="/docs/roadmap">What’s next</Anchor> page says what is in it, and the first
          release will appear here, fetched from GitHub, the day it ships.
        </Text>
      )}
    </Alert>
  );
}

/**
 * `initialReleases` is what the build compiled, so the releases are in the
 * served HTML for crawlers and the browser makes no request. Without it (the
 * build could not reach GitHub) the component fetches at runtime instead.
 *
 * Each release joins the docs engine's table of contents (`data-toc-entry`).
 * The built ones are in the page when it reads it; the ones fetched at runtime
 * arrive after, so it is asked to read the page again.
 */
export function ReleaseNotes({ initialReleases }: { initialReleases?: Release[] }) {
  const { data, error, isLoading, ready } = useReleaseNotes(initialReleases);

  useEffect(() => {
    if (data.length > 0 && data !== initialReleases) {
      window.dispatchEvent(new Event(TOC_REFRESH_EVENT));
    }
  }, [data, initialReleases]);

  if (error) {
    return (
      <Alert my={32} icon="⚠️" title="Failed to load releases" color="red">
        {error}
      </Alert>
    );
  }

  // Loading and empty are DIFFERENT screens. Folding them together is how a
  // repo with no releases yet showed "Loading releases..." forever, with
  // skeletons that never resolved, on a live site.
  if (isLoading || !ready) {
    return (
      <Stack mt={24} w="100%" align="center">
        <Group>
          <Text>Loading releases...</Text>
          <Loader type="dots" />
        </Group>
        <Skeleton height={200} width="100%" radius={12} />
        <Skeleton height={50} width="100%" radius={12} />
        <Skeleton height={20} width="100%" radius={12} />
      </Stack>
    );
  }

  if (data.length === 0) {
    return <NoReleasesYet />;
  }

  return (
    <Stack mt={24} onClick={(event) => copyFromButton(event.target)}>
      <Timeline active={1} bulletSize={32} lineWidth={4}>
        {data.map((release: Release) => (
          <TimelineItem
            id={release.tag_name}
            className={classes.item}
            key={release.id}
            data-toc-entry
            data-toc-depth={3}
            data-toc-value={tocLabel(release)}
            bullet={<IconPackage size={20} />}
            title={<Badge size="xl">{release.tag_name}</Badge>}
          >
            <Text size="sm" fw={800} mb={16}>
              {release.displayDate}
            </Text>
            {release.body ? (
              <Typography className={classes.body}>
                <div dangerouslySetInnerHTML={{ __html: release.body }} />
              </Typography>
            ) : (
              // A body that would not compile is shown as it was written, rather
              // than dropped or swallowed. See `compileReleaseBodies`: before
              // this, one such body hid every release behind the skeleton.
              <Text size="sm" style={{ whiteSpace: 'pre-wrap' }}>
                {release.rawBody}
              </Text>
            )}
          </TimelineItem>
        ))}
      </Timeline>
      <Button
        color="orange"
        component="a"
        href={config.releaseNotes.url}
        variant="gradient"
        size="sm"
        gradient={{ from: 'dark.9', to: 'dark.8', deg: 45 }}
        leftSection={<IconBrandGithub size={18} />}
        radius="xl"
      >
        View full changelog on GitHub
      </Button>
    </Stack>
  );
}
