'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Tooltip } from '@mantine/core';
import { IconBrandDiscordFilled, IconExternalLink, IconMenu2 } from '@tabler/icons-react';
import config from '@/config';
import { isMenu, type TopNavEntry } from '@/lib/docs/types';
import { discordLinkProps } from '../Discord/discord';
import { Logo } from '../Logo/Logo';
import { PANEL_OPENER_ATTRIBUTE, registerPanelOpener } from '../Mascot/guide';
import { SearchTrigger } from '../shell/SearchTrigger/SearchTrigger';
import { SidebarToggle, type SidebarToggleProps } from '../shell/SidebarToggle/SidebarToggle';
import { MenuBarReading } from './MenuBarReading';
import { panelDemo } from './panel-demo';
import { PanelDemo } from './PanelDemo';
import { PanelHint } from './PanelHint';
import { productSections } from './sections';
import classes from './MenuBarHeader.module.css';

/**
 * The site's one bar, and it is a picture of where the product lives.
 *
 * A macOS menu bar, not a web navbar: the mark and the name on the left, the
 * menus beside them, the status items on the right — and the rightmost of
 * those is Lancetta's own, rebuilt (see `MenuBarReading`). It is attached to
 * the top edge, narrower than the page, and rounded at the two bottom corners,
 * so it reads as an object the page hangs from rather than a strip of chrome.
 *
 * It is the docs engine's header (`components/MantineNavBar`, which the
 * engine's SiteShell draws in its `AppShell.Header`), so it carries what the
 * engine's own header would: the search, the hamburger that opens the
 * navigation on a phone, and on docs pages the button that brings a
 * collapsed sidebar back.
 */

/**
 * What the bar shows. A subset of `productSections` plus the docs: six menus
 * in a bar this size stop reading as menus and start reading as a toolbar.
 * The hrefs are absolute (`/#features`, not `#features`) because this bar is
 * on every page, and a bare fragment from inside the docs scrolls nowhere.
 */
const menus = [
  { id: 'overview', href: '/#overview', label: 'Overview' },
  { id: 'features', href: '/#features', label: 'Features' },
  { id: null, href: '/docs', label: 'Docs' },
  { id: 'roadmap', href: '/#roadmap', label: 'What’s next' },
  { id: 'faq', href: '/#faq', label: 'FAQ' },
] as const;

export interface MenuBarHeaderProps {
  /** The header links, from `app/_meta.tsx`: the phone's and the tablet's navigation */
  nav: TopNavEntry[];
  /** The phone's menu button, which opens the engine's navigation sheet */
  burgerOpened: boolean;
  onBurgerClick: () => void;
  /** The desktop sidebar toggle, on docs routes */
  sidebar?: SidebarToggleProps;
}

/**
 * The navigation between the phone and the bar's own menus (62em to 75em):
 * the engine's sheet is a phone's only, and above it the sidebar is the
 * desktop one, so the `app/_meta.tsx` links that Nextra's panel listed there
 * drop from the same hamburger, as a menu.
 */
function TabletNav({ nav }: { nav: TopNavEntry[] }) {
  return (
    <Menu position="bottom-end" withinPortal>
      <Menu.Target>
        <button
          type="button"
          className={classes.burger}
          data-scope="menu"
          aria-label="Open the site menu"
        >
          <IconMenu2 size={18} />
        </button>
      </Menu.Target>
      <Menu.Dropdown>
        {nav.map((entry) =>
          isMenu(entry) ? (
            <Fragment key={entry.key}>
              <Menu.Divider />
              <Menu.Label>{entry.title}</Menu.Label>
              {entry.items.map((item) => (
                <NavItem
                  key={item.key}
                  title={item.title}
                  href={item.href}
                  newWindow={item.newWindow}
                />
              ))}
            </Fragment>
          ) : (
            <NavItem
              key={entry.key}
              title={entry.title}
              href={entry.href}
              newWindow={entry.newWindow}
            />
          )
        )}
      </Menu.Dropdown>
    </Menu>
  );
}

function NavItem({
  title,
  href,
  newWindow,
}: {
  title: React.ReactNode;
  href: string;
  newWindow?: boolean;
}) {
  return (
    <Menu.Item
      component="a"
      href={href}
      target={newWindow ? '_blank' : undefined}
      rel={newWindow ? 'noopener noreferrer' : undefined}
      rightSection={newWindow ? <IconExternalLink size={12} stroke={1.5} /> : undefined}
    >
      {title}
    </Menu.Item>
  );
}

export function MenuBarHeader({ nav, burgerOpened, onBurgerClick, sidebar }: MenuBarHeaderProps) {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const barRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const readingRef = useRef<HTMLButtonElement>(null);

  // The bar's entrance is a CSS animation now (`bar-arrive` in the stylesheet),
  // not a `data-ready` flag flipped from here. It used to be an effect, which
  // made the bar's RESTING state invisible: a reader whose script never lands
  // got no header at all. See the comment on `.bar`.

  /*
   * Which section the reader is in, measured against the bar's own bottom
   * edge, so the bar's height never enters the arithmetic. Measured ON the
   * scroll event rather than a frame later, for the reason the hero's stage
   * gives: a frame deferred to requestAnimationFrame is a frame a headless
   * render never delivers, and the site's own snapshot tool is headless.
   */
  useEffect(() => {
    if (!onHome) {
      setActive(null);
      return undefined;
    }
    const spy = () => {
      const bar = barRef.current;
      if (!bar) {
        return;
      }
      const edge = bar.getBoundingClientRect().bottom + 8;
      let current: string = productSections[0].id;
      for (const section of productSections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= edge) {
          current = section.id;
        }
      }
      setActive(current);
    };
    spy();
    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('resize', spy);
    return () => {
      window.removeEventListener('scroll', spy);
      window.removeEventListener('resize', spy);
    };
  }, [onHome]);

  /*
   * The panel closes the way the app's does: a click anywhere else unless it is
   * pinned, Escape always, and — the page's own two cases — a change of page,
   * and the page SCROLLING, pinned or not (user, 2026-09-23: *"quando l'utente
   * scrolla la pagina, la finestrella si dovrebbe chiudere comunque"*). A
   * menu-bar panel is not part of the page, and one that stays put while the
   * page slides under it reads as stuck. The 24px is for trackpad jitter, not
   * for scrolling. The click on the reading itself is left to its `onClick`,
   * or it would close here and reopen there.
   */
  useEffect(() => {
    if (!panelOpen) {
      return undefined;
    }
    panelRef.current?.focus({ preventScroll: true });
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || readingRef.current?.contains(target)) {
        return;
      }
      // The character in the corner opens the panel too (`ScrollGuide`): a
      // click on it is one more way in, not a click elsewhere.
      if (target instanceof Element && target.closest(`[${PANEL_OPENER_ATTRIBUTE}]`)) {
        return;
      }
      if (!pinned) {
        setPanelOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPanelOpen(false);
        readingRef.current?.focus({ preventScroll: true });
      }
    };
    const openedAt = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - openedAt) > 24) {
        setPanelOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, [panelOpen, pinned]);

  useEffect(() => {
    setPanelOpen(false);
  }, [pathname]);

  // The one opener the character in the home page's corner asks (`guide.ts`):
  // the open state is this bar's, on every page, and the corner only asks.
  useEffect(() => registerPanelOpener(() => setPanelOpen(true)), []);

  const released = config.app.released;

  return (
    <div className={classes.dock}>
      {/* A <div>: the engine's AppShell.Header around it is the page's one banner landmark. */}
      <div ref={barRef} className={`lan-menubar ${classes.bar}`}>
        <div className={classes.left}>
          {sidebar && <SidebarToggle {...sidebar} />}
          <Link href="/" className={classes.brand} aria-label="Lancetta, home">
            <Logo size={20} />
            <span className={classes.brandName}>Lancetta</span>
          </Link>

          <nav className={classes.menus} aria-label="Sections">
            {menus.map((menu) => (
              <Link
                key={menu.href}
                href={menu.href}
                className={classes.menu}
                aria-current={menu.id && active === menu.id ? 'location' : undefined}
              >
                {menu.label}
              </Link>
            ))}
          </nav>
        </div>

        {/*
          THE CENTRE COLUMN, and the position is load-bearing rather than
          taste: the hero's first frame is this menu dropping open under the
          bar, so it hangs from the bar's centre line. It is also where the
          notch sits on the Mac this app was drawn for — which is what the
          second frame is about.
        */}
        <MenuBarReading
          open={panelOpen}
          onToggle={() => {
            // The phone's navigation sheet lies over the page, the panel's slot included: an
            // open sheet would hide the panel this opens, and its focus with it.
            if (burgerOpened) {
              onBurgerClick();
            }
            setPanelOpen((open) => !open);
          }}
          controls="lancetta-panel-demo"
          buttonRef={readingRef}
        />

        <div className={classes.status}>
          <div className={classes.search}>
            <SearchTrigger />
          </div>
          {/*
            One more status item, in Discord's own blurple: the community's
            home since 2026-10-08. Hidden on a phone with the one action
            beside it, so it never becomes the bar's only action there.
          */}
          <Tooltip label="Join us on Discord" withArrow>
            <a {...discordLinkProps} className={classes.discord} aria-label="Join us on Discord">
              <IconBrandDiscordFilled size={16} />
            </a>
          </Tooltip>
          {/*
            A plain anchor, as the hero's and the closing section's download
            buttons are: `/download` is a route handler that 302s to the DMG on
            GitHub, not a page. As a next/link on a bar that is on every page,
            it was prefetched on every page view, the cross-origin redirect
            failed on CORS and logged two console errors; and a click fetched it
            as RSC first, failed the same way, and only then fell back to a
            normal navigation (2026-10-11).
          */}
          {released ? (
            <a href="/download" className={classes.cta}>
              Download
            </a>
          ) : (
            <Link href="/docs" className={classes.cta}>
              Read the docs
            </Link>
          )}
          {/*
            The engine's sheet on a phone (it holds the `app/_meta.tsx` links
            and the docs), the links as a menu up to 75em, where the bar's own
            menus take over.
          */}
          <button
            type="button"
            className={classes.burger}
            data-scope="sheet"
            aria-label={burgerOpened ? 'Close navigation' : 'Open navigation'}
            aria-expanded={burgerOpened}
            onClick={onBurgerClick}
          >
            <IconMenu2 size={18} />
          </button>
          <TabletNav nav={nav} />
        </div>
      </div>

      <PanelHint enabled={onHome} open={panelOpen} onOpen={() => setPanelOpen(true)} />

      {panelOpen && (
        <div className={classes.panelSlot}>
          <PanelDemo
            id="lancetta-panel-demo"
            state={panelDemo}
            pinned={pinned}
            onPin={setPinned}
            onClose={() => setPanelOpen(false)}
            panelRef={panelRef}
          />
          <p className={classes.panelNote}>
            Invented numbers. The buttons open the page that explains them.
          </p>
        </div>
      )}
    </div>
  );
}
