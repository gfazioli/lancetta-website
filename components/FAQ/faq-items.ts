/*
 * The FAQ, as plain text: what the page renders and what its FAQPage JSON-LD
 * quotes come from this one list, so the two cannot drift. Every answer is a
 * claim someone can check, so each one has to be true of the build that is
 * actually shipping: do not describe a feature in the present tense until it
 * ships, and check the app's own CLAUDE.md and git log, not this comment.
 *
 * A plain module rather than part of `FAQ.tsx`, which is a client component:
 * `FaqJsonLd` renders on the server (`content/faq.mdx`), where an import from
 * a client module arrives as a reference, not as this array. The answers
 * the page draws with links are in `FAQ.tsx` (`richAnswers`), and a
 * test holds their text to the plain text here.
 */
export interface FaqEntry {
  value: string;
  question: string;
  answer: string;
}

export const faqEntries: FaqEntry[] = [
  {
    value: 'what',
    question: 'What is Lancetta?',
    answer:
      'Lancetta is a native macOS menu-bar app that tells you when and how to use your coding agents. It reads the quota of Codex and Claude Code without spending any, keeps every reading, and scans the files the agents load at every start; from those it suggests what to do next: go all in while a window has room it would lose, lower the effort or hand routine work to a lighter model before an agent stops, move to the other agent while it has room, trim a setup every session pays for. It also keeps your Claude Code and Codex sessions on one wall, the ones waiting on you first.',
  },
  {
    value: 'name',
    question: 'Why “Lancetta”?',
    answer:
      'A lancetta is the hand of an instrument — the needle that says where you are. It names what the app does rather than which tools it happens to watch, which is why it survives a third and a fourth agent.',
  },
  {
    value: 'tokens',
    question: 'Does Lancetta spend tokens to read my quota?',
    answer:
      'No, and that is the constraint the whole app is built around. Codex answers an account question directly — measured over twelve reads, the lifetime token counter did not move by one. Claude’s numbers come from one account read, made with the sign-in Claude Code keeps on your Mac — the same request Claude Code’s own /usage makes, with no model in the loop. Asking a model how much quota is left would cost tokens on every poll, and it is the one route Lancetta will never take.',
  },
  {
    value: 'agents',
    question: 'Which agents does it support?',
    answer:
      'For quota and suggestions, Codex and Claude Code today. A new agent needs code that can read its quota without spending any, which is the whole constraint — so agents arrive with the app rather than being added by hand in Settings. Maintenance reads more: the instruction files of Claude Code, Codex, Cursor, GitHub Copilot and Gemini. Sessions lists the sessions of both Claude Code and Codex.',
  },
  {
    value: 'not-found',
    question: 'Lancetta says it can’t find Codex, but Codex is installed. Why?',
    answer:
      'An app opened from the Finder inherits almost no PATH, so Lancetta looks for Codex itself: in the places installers use, and then by asking your shell. A Codex installed somewhere else looks exactly like one that is not installed — so Settings › Sources lists every place Lancetta looked and what was there, and lets you choose the codex binary yourself. A binary you choose is the only one Lancetta runs.',
  },
  {
    value: 'different',
    question: 'How is it different from a quota monitor?',
    answer:
      'A monitor shows you the percentage; Lancetta tells you what to do with it. Other tools read the quota well, and some keep its history and draw where your pace leads too. Lancetta is built around the decision instead: each suggestion says what to do (spend a window about to reset unused, lower the effort, hand routine work to a lighter model, move to the other agent while it has room) and names the readings it rests on, starting from the percentage your account reports. Around that, it checks the files your agents load at every start, keeps your sessions on one wall, and finds the processes and files they leave behind. It watches two agents rather than dozens, and goes deep on both.',
  },
  {
    value: 'suggestions',
    question: 'Where do its suggestions come from?',
    answer:
      'From the readings Lancetta keeps, never from a model. Each one is worked out on your Mac from the percentage your account reports, the rate it has been moving at, when the window resets, whether you hold a free reset, and the effort set in the agent’s own settings, and each names what it rests on so you can check it. When nothing needs changing, it says that too. The panel draws that rate too: unless you choose otherwise, the 5-hour bar carries on, faint, to where it leaves the window at the reset, amber only when it would stop the agent before then. Suggestions sit at the top of the panel and of the window; the ones that cannot wait (an agent about to stop, a window about to reset with room left, a free reset about to lapse) also arrive once as a notification, which Settings › Notifications › Suggestions turns off.',
  },
  {
    value: 'sessions',
    question: 'I run several sessions at once. Can it tell me which one needs me?',
    answer:
      'Yes, for Claude Code and Codex. The Sessions pane keeps every Claude Code and Codex session you started as a post-it on a wall: Your turn first (it finished its turn, asks you something, stopped or failed, or its terminal closed), then Working, then what you concluded. It reads the list each agent keeps of its sessions (for Codex, the ones open in it) and starts or closes none of them: Done takes a post-it down without closing its session. A background session opens in your terminal in one click, and the sessions can have a menu-bar item of their own, counting the ones that wait on you.',
  },
  {
    value: 'stale',
    question: 'What happens when a reading goes stale?',
    answer:
      'It says so. Every reading carries the time it was taken, and an unknown is drawn as an unknown — never as 0%. A status line rendering an unknown as zero, and a three-hour-old number as current, is the defect this app exists because of.',
  },
  {
    value: 'model-limit',
    question: 'Claude says I am out, but Lancetta shows two thirds left. Which is right?',
    answer:
      'Both, and that gap is one Lancetta closes. Some plans give one model a weekly limit of its own, counted separately from the window every monitor reads — so the model you actually want can be spent while the general window is comfortable. The account sends that limit as a row of its own, and Lancetta draws it under the name your account gives it, with a sentence when its week is spent, when it is back, and when it is heading for empty before it resets. It needs the account route: the status-line file carries the two general windows and nothing else.',
  },
  {
    value: 'ultra',
    question: 'Does it work with Claude’s Ultra plan, which has no 5-hour limit?',
    answer:
      'Yes. A verified Ultra account has only weekly limits, and Lancetta reads it that way: the menu bar shows the week with its reset counted in days, the 5-hour rows are gone instead of showing a dash (a table that needs the cell says “No 5-hour limit”), and the suggestions warn about the week, the only limit that can stop you. It needs Connect: on Ultra the status-line file is no longer written, and the card says so.',
  },
  {
    value: 'interrupt',
    question: 'Will it interrupt me?',
    answer:
      'Only about what the menu bar cannot already show. The percentage is on your bar, so Lancetta does not announce it unless you choose a level in Settings › Notifications; it speaks first when a suggestion cannot wait — an agent that will stop within the hour, a window about to reset with room left, a free reset about to lapse — when a window will run out before it resets, when an agent has nothing left, when it is ready again, when a reading has stopped moving while looking live, and when Codex grants you a free reset. A banner about an agent carries the first steps of its suggestion. Each once, at the moment it changes, and never on launch, with two exceptions: a free reset granted while Lancetta was closed, which is news rather than a state, and a suggestion that cannot wait, said once at the first reading. macOS is asked for permission the first time there is actually something to say. Alerts and suggestions are separate switches, each agent has its own, and a sound is reserved for the two moments you are not looking at a screen.',
  },
  {
    value: 'surfaces',
    question: 'Is Lancetta only in the menu bar?',
    answer:
      'Mostly, and that is the point. There is also a window — ⌘O from the panel — with the same suggestions first, the daily token chart, both agents in detail, the background processes the agents have left running, Maintenance, which checks the files they read at every start, and Sessions, the wall of your Claude Code and Codex sessions. A Dock icon appears while that window is open and goes again when you close it, because a window needs its app to be a normal one; at rest Lancetta keeps nothing in the Dock unless you ask it to in Settings › General, and closing the window quits nothing. On a Mac with a notch the reading also sits under it. And on any Mac the sessions can have a menu-bar item of their own, counting the ones that wait on you.',
  },
  {
    value: 'command-line',
    question: 'Can my agents ask Lancetta before a long task?',
    answer:
      'Yes, once you install the lancetta command and its Agent Skill, from Settings › General › Command line. The skill has Claude Code and Codex check how much room is left and what Lancetta suggests before a long or expensive task, and say the suggestion that matters in one sentence. In a terminal, lancetta statusline prints each agent’s windows and Lancetta’s first suggestion on one line, for your prompt, and lancetta advice prints the most urgent suggestion, or nothing. Each reads what Lancetta already keeps on your Mac: no model is asked, and no quota is spent.',
  },
  {
    value: 'raycast',
    question: 'Is there a Raycast extension?',
    answer:
      'Yes, and it is free: Lancetta is in the Raycast Store. Four commands, without leaving the keyboard: Show Quota (the suggestions, each window with its reset, and Lancetta’s chart of a window), Agent Sessions (what is working and what waits on you, opened in your terminal), Token Usage (Claude Code’s tokens per day and per project) and Codex Processes. In Raycast AI, @lancetta answers from the same readings. It is a companion to the app, not a replacement: it shows what Lancetta reads on your Mac and never asks Claude or Codex itself, so it needs the app installed, and running for the quota and the sessions to stay current. Codex Processes alone works without it, and reclaiming what those processes hold is still done in the app.',
  },
  {
    value: 'memory',
    question: 'What about the processes the agents leave behind?',
    answer:
      'Coding agents leave a background process tree behind for every folder they worked in, and nothing ever reaps them: close the folder before the session ends and nothing is ever told to stop. Measured once on one Mac: 28 processes holding 2.68 GB, 12 of them serving folders that had already been deleted. Lancetta lists them and reclaims that memory on your say-so — and it always shows you what it is about to stop before it stops it.',
  },
  {
    value: 'maintenance',
    question: 'What does the Maintenance pane do?',
    answer:
      'It lists the files your coding agents read (CLAUDE.md, AGENTS.md, rules, skills, commands, settings and memory) in each repository Claude Code or Codex has worked in recently and the folders above it, and measures what loads at each start against Claude Code’s own warning thresholds. Its 25 checks say what is wrong, from instruction files to hooks and servers that can’t start, each with why it matters. Eight kinds of finding have a fix that needs no choosing, such as importing AGENTS.md into CLAUDE.md, keeping a personal file out of git or quoting a hook’s path: each is shown in full before it is applied, one at a time or all at once with Fix All, and applied whole or not at all. The rest opens in Claude Code or Codex, whichever the file belongs to, with the prompt already written. Files no agent uses can go to the Trash, and so can what the agents left on disk that nothing uses any more: the Storage card lists it, and nothing a running program holds is offered.',
  },
  {
    value: 'privacy',
    question: 'Does anything leave my Mac?',
    answer:
      'Not what you do with the agents. Lancetta reads what is already on your machine and draws it in your menu bar. There is no account, no server of ours and no telemetry; the only requests are the usage reads the agents themselves make (to Anthropic and OpenAI, with your own sign-in), the update check you turn on, and a sponsor picture in About. Maintenance reads the agents’ instruction files where they are, the suggestions read the effort set in Claude Code’s and Codex’s own settings, and Sessions asks your own Claude Code and Codex for the lists of their sessions; none of it leaves the Mac, unless you hand a finding to Claude Code or Codex, which then works as it always does. The privacy page lists each one.',
  },
  {
    value: 'macos',
    question: 'What macOS version do I need?',
    answer:
      'macOS 15 (Sequoia) or later. The notch panel needs a Mac that has a notch; on any other Mac the island never appears, and the menu-bar item works the same everywhere.',
  },
  {
    value: 'languages',
    question: 'Which languages does Lancetta speak?',
    answer:
      'English, Italian, French, German, Spanish, Portuguese and Dutch. Lancetta follows your Mac’s language — there is no switch in the app; to use another one, reorder your preferred languages in System Settings › General › Language & Region. The report you copy for an issue and the command line’s output stay in English, so whoever reads them can.',
  },
  {
    value: 'marks',
    question: 'Are those the real Codex and Claude logos?',
    answer:
      'They are the vendors’ own marks, drawn from vector data so they stay sharp at any size, and used nominatively — to name the products Lancetta reads. Lancetta is not affiliated with, or endorsed by, OpenAI or Anthropic, and one switch in Settings replaces every agent’s mark with a neutral system symbol.',
  },
  {
    value: 'price',
    question: 'What does it cost?',
    answer: 'Lancetta is free. If you find it useful, consider sponsoring the project.',
  },
  {
    value: 'when',
    question: 'Where do I download it?',
    answer:
      'The download button takes you straight to the latest DMG. It is signed with an Apple Developer ID and notarized by Apple, so it opens without the detour Gatekeeper puts unsigned apps through, and it updates itself from then on. What’s next says what has shipped and what is being built, and every build is on the releases page.',
  },
];

export const faqQuestions = faqEntries.map((entry) => entry.question);
