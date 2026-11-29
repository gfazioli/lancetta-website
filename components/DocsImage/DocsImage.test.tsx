import type { CSSProperties } from 'react';
import { render } from '@/test-utils';
import { DocsImage, docsSizes } from './DocsImage';

// What is under test is what DocsImage hands to the engine's ImageZoom, so a
// stand-in records exactly that.
jest.mock('@/components/docs', () => ({
  ImageZoom: (props: { alt?: string; sizes?: string; style?: CSSProperties }) => (
    <img alt={props.alt} data-sizes={props.sizes} style={props.style} />
  ),
}));

// A static import, the shape the engine's remark-static-images makes of a
// Markdown image in `public/`.
const capture = {
  src: '/_next/static/media/screenshot-menu-dark.1z71mrr.png',
  width: 760,
  height: 1478,
};

function drawn(props: Parameters<typeof DocsImage>[0]) {
  const { container } = render(<DocsImage {...props} />);
  return container.querySelector('img')!;
}

describe('DocsImage', () => {
  it('draws a Retina capture at its size in points, and asks for that width', () => {
    const img = drawn({ src: capture, alt: 'The panel' });
    expect(img.style.maxWidth).toBe('min(100%, 380px)');
    expect(img.dataset.sizes).toBe(docsSizes(380));
  });

  it('asks for the smaller of the column and the capture in points', () => {
    const img = drawn({ src: { ...capture, width: 2400, height: 1600 }, alt: 'The window' });
    expect(img.style.maxWidth).toBe('min(100%, 1200px)');
    expect(img.dataset.sizes).toBe(docsSizes(1200));
  });

  it('reads a capture imported as a module the same way', () => {
    const img = drawn({ src: { default: capture }, alt: 'The panel' });
    expect(img.style.maxWidth).toBe('min(100%, 380px)');
  });

  it('leaves anything that is not a capture as it was', () => {
    const icon = drawn({
      src: { ...capture, src: '/_next/static/media/icon-512x512.png' },
      alt: '',
    });
    expect(icon.style.maxWidth).toBe('');
    expect(icon.dataset.sizes).toBe(docsSizes());

    const remote = drawn({ src: 'https://example.com/screenshot-x.png', alt: '' });
    expect(remote.style.maxWidth).toBe('');
  });

  it('keeps a style passed in, over its own', () => {
    const img = drawn({ src: capture, alt: '', style: { maxWidth: '100%' } });
    expect(img.style.maxWidth).toBe('100%');
  });
});

// The column: in rem and em, as the engine lays it out, so that it moves with
// the visitor's default font.
describe('docsSizes', () => {
  it('follows the column for a picture of unknown width', () => {
    expect(docsSizes()).toBe(
      '(width < 55.75em) calc(100vw - 2rem), (width < 62em) 53.75rem, (width < 75em) calc(100vw - 21.5rem), (width < 91.25em) calc(100vw - 38.5rem), 52.75rem'
    );
  });

  it('asks for the smaller of the column and the picture, in each stretch', () => {
    expect(docsSizes(380)).toBe(
      '(width < 55.75em) min(calc(100vw - 2rem), 380px), (width < 62em) min(53.75rem, 380px), (width < 75em) min(calc(100vw - 21.5rem), 380px), (width < 91.25em) min(calc(100vw - 38.5rem), 380px), min(52.75rem, 380px)'
    );
  });
});
