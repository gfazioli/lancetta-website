// The Undolog Discord's invite, read by `community` and by the sidebar's `links`.
const DISCORD_INVITE = 'https://discord.gg/rdWu5yFCR6';

export default {
  metadata: {
    title: {
      // 51 characters, inside the 50–60 OG/SERP sweet spot. "Quota" carries
      // the search intent, "Guidance" what the app does with it (0.50.0:
      // it guides, it does not monitor), and naming Codex and Claude Code
      // says who it is for in the words people search with.
      default: 'Lancetta — Quota Guidance for Codex and Claude Code',
      template: '%s | Lancetta',
    },
    description:
      'A native macOS menu-bar app that tells you when and how to use Codex and Claude Code (push on, slow down or switch) from their own quota readings.',
    metadataBase: new URL('https://lancetta.app/'),
    keywords: [
      'Lancetta',
      'macOS',
      'menu bar',
      'Codex',
      'Claude Code',
      'coding agent',
      'quota monitor',
      'usage advice',
      'CLAUDE.md',
      'AGENTS.md',
      'rate limit',
      'token usage',
      'SwiftUI',
      'developer tools',
    ],
    generator: 'Next.js',
    applicationName: 'Lancetta',
    appleWebApp: {
      title: 'Lancetta',
    },
    openGraph: {
      url: './',
      siteName: 'Lancetta',
      locale: 'en_US',
      type: 'website',
    },
    other: {
      // lancetta-6, the brand accent — see theme.ts for where it comes from.
      'msapplication-TileColor': '#824bfc',
    },
    twitter: {
      card: 'summary_large_image',
      site: '@gfazioli',
      creator: '@gfazioli',
    },
    alternates: {
      canonical: './',
    },
  },
  docs: {
    // No "Edit this page" link. Nextra drew one from `docsRepositoryBase`,
    // and it was a 404 on every page (`tree/main/content//content/…`): the
    // site's feedback goes to feedback@, not to pull requests.
    editUrlBase: '',
    sidebar: {
      defaultMenuCollapseLevel: 1,
      // At the foot of the sidebar, as on Nextra; a collapsed sidebar comes back from the header.
      toggle: 'sidebar' as 'header' | 'sidebar',
    },
    // The site is light only (app/layout.tsx): no switch to offer.
    colorSchemeControl: false as boolean,
  },
  // The sidebar's foot: the public website repository (the app's is private)
  // and the community's Discord.
  links: {
    github: 'https://github.com/gfazioli/lancetta-website',
    discord: DISCORD_INVITE,
    discordLabel: 'Join us on Discord',
  },
  head: {
    mantine: {
      // LIGHT ONLY (2026-09-19). There is no scheme switch on the site:
      // Mantine is forced light in `app/layout.tsx`. This value is what the
      // pre-hydration script writes, so it has to agree with it.
      defaultColorScheme: 'light',
      nonce: '8IBTHwOdqNKAWeKl7plt8g==',
    },
  },
  gitHub: {
    // The app repo is PRIVATE, so releases are published on this website
    // repo — the same arrangement FinderGit and Netfox run.
    repo: 'gfazioli/lancetta-website',
    apiUrl: 'https://api.github.com',
    releasesUrl: 'https://api.github.com/repos/gfazioli/lancetta-website/releases',
  },
  releaseNotes: {
    url: 'https://github.com/gfazioli/lancetta-website/releases',
    maxReleases: 10,
    // release.sh will name every app release "Lancetta X.Y.Z"; the feed keeps
    // only releases with this name prefix, so a website-internal release (the
    // site template tags its own) never appears in the app's notes.
    appReleaseNamePrefix: 'Lancetta',
    displayCount: 3,
  },
  releaseCadence: {
    // The homepage strip states the app's total downloads only from this
    // many on: a small number reads as "hardly anyone uses it", which is the
    // opposite of what the line is there to say. Below it the strip simply
    // leaves the figure out. Each app site sets its own.
    downloadsShownFrom: 1000,
  },
  search: {
    queryKeyword: 'q',
    minQueryLength: 3,
    limitKeyword: 'limit',
    defaultMaxResults: 5,
    excerptLengthKeyword: 'excerptLength',
    defaultExcerptLength: 30,
    defaultLanguage: 'en',
  },
  app: {
    // Every field here is written by the app's `scripts/release.sh`, which reads them
    // off the BUILT .app rather than off a build setting — what the product declares
    // about itself cannot disagree with what runs. Do not hand-edit them: a
    // hand-kept copy of a value the pipeline owns is the copy that drifts, and
    // netfox.app shipped exactly that (a minMacOS nobody could see, wrong for a
    // whole release, published to search engines as the supported OS).
    //
    // `released` gates the Download tab, the hero button and the JSON-LD download
    // claim. It went true with the first release, v0.2.0 on 2026-09-18 — v0.2 and
    // not v0.1 because the memory half planned for later landed in the same build.
    version: '0.74.0',
    released: true,
    releaseDate: '2026-12-11',
    minMacOS: '15.0',
    // The FALLBACK for `/download`, which normally resolves the newest release's
    // .dmg from the GitHub API. A failure there lands the reader on the releases
    // page rather than on nothing.
    downloadUrl: 'https://github.com/gfazioli/lancetta-website/releases/latest',
  },
  // The community's home since 2026-10-08: the Undolog Discord server, shared
  // by FinderGit, Netfox, Lancetta and octoscope. The invite never expires.
  // The Undolog Slack it replaces is being retired: link nothing there. Every page
  // reads the invite from here, except `content/faq.mdx`, whose plain markdown
  // link is what gets the docs' link style.
  community: {
    discord: DISCORD_INVITE,
    // The app version current when the server opened. The home page's "Just
    // opened" badge decays from it (`isRecent`): gone two minor releases on,
    // with no one having to remember it.
    discordSince: '0.17.0',
    // The release newsletter: the subscribe form is Substack's, so nothing on
    // this site collects an address. The footer band, its icon, the prompt and
    // the Support menu all link here.
    newsletter: 'https://lancetta.substack.com',
    // Lancetta's own YouTube channel since 2026-10-27: the footer links this,
    // never the author's personal channel.
    youtube: 'https://www.youtube.com/@Lancetta-app',
  },
  // The directories Lancetta is listed on, as badges, in this order; the shape
  // is findergit.app's. `placement` says where each one goes: Product Hunt's
  // alone under the hero, where its vote count is proof a visitor reads. There
  // is no footer row yet: the first listing that goes there brings
  // findergit.app's (`ListedOn`) with it, and a test fails until it does.
  // `width` and `height` only give the ratio, and it has to be the SVG's own
  // viewBox: the host's stylesheet draws every badge in a row at one height.
  //
  // `src` is the directory's own URL, exactly as its embed code gives it,
  // never a copy served from here: a directory's verifier looks for its badge
  // IMAGE as well as the link (LaunchNest refused findergit.app's copy on
  // 2026-10-08, "We couldn't find the badge image on that page").
  directoryBadges: [
    {
      // Launched 2026-10-19, post 1254725.
      name: 'Product Hunt',
      placement: 'hero',
      href: 'https://www.producthunt.com/products/lancetta?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-lancetta',
      src: 'https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1254725&theme=neutral&t=1792409230173',
      alt: 'Lancetta - Know when to push your coding agents, and when to ease off | Product Hunt',
      width: 250,
      height: 54,
    },
  ],
  // Who publishes the site, as Italian law asks every VAT-registered owner to
  // say: the VAT number on the home page (art. 35 DPR 633/72), and name,
  // contact and VAT number reachable from every page (art. 7 D.Lgs. 70/2003).
  // The footer's last line reads these, and so do /docs/legal and
  // /docs/privacy. The contact addresses are written in those two pages as
  // plain markdown links, which is what gets the docs' link style (a JSX <a>
  // in MDX gets none), so they are not kept here. The same
  // values on every Undolog site.
  legal: {
    brand: 'Undolog',
    owner: 'Giovambattista Fazioli',
    vatNumber: '12343751009',
  },
} as const;
