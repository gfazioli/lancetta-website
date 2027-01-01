import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@/test-utils';
import { RaycastSection } from './RaycastSection';

const docs = readFileSync(join(__dirname, '..', '..', 'content', 'raycast.mdx'), 'utf8');
const words = (text: string) => text.replace(/\s+/g, ' ');

describe('RaycastSection', () => {
  // A reader learns it here, before the Store: an extension their Mac cannot
  // run, or an @lancetta their Raycast plan does not have (#166).
  it('asks for what /docs/raycast asks for', () => {
    const text = words(render(<RaycastSection />).container.textContent!);
    const page = words(docs);
    // Read off the page, so a new version there fails here.
    const raycast = page.match(/\*\*(Raycast [\d.]+)\*\*, which runs on macOS Tahoe/)?.[1];
    expect(raycast).toBeDefined();
    for (const need of [raycast!, 'macOS Tahoe with Apple silicon', 'Raycast AI', 'Raycast Pro']) {
      expect(page).toContain(need);
      expect(text).toContain(need);
    }
    // The app itself: a recent one, kept running.
    expect(page).toContain('a recent Lancetta');
    expect(page).toContain('Keep Lancetta running');
    expect(text).toContain('Lancetta app, up to date: keep it running');
  });

  it('names no version of Lancetta (docs/content.md)', () => {
    const { container } = render(<RaycastSection />);
    expect(container.textContent).not.toMatch(/Lancetta v?\d/);
  });
});
