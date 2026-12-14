import { ImageResponse } from 'next/og';
import type { NextRequest } from 'next/server';
import { guideBySlug } from '../../../lib/guides';

export const config = { runtime: 'edge' };

/** Each guide's banner borrows its page's palette and type. */
const THEMES: Record<
  string,
  { bg: string; ink: string; accent: string; band: string[]; font: string; localFont: string }
> = {
  'hong-kong': {
    bg: '#fff8ec',
    ink: '#1c1b19',
    accent: '#d8321f',
    band: ['#0f6b4c', '#d8321f'],
    font: 'Bricolage Grotesque',
    localFont: 'Noto Sans HK',
  },
  macao: {
    bg: '#fffdf6',
    ink: '#1f4e9c',
    accent: '#a8740a', // Senado ochre, darkened to read on white
    band: ['#1f4e9c', '#f2c14e'],
    font: 'Fraunces',
    localFont: 'Noto Serif HK',
  },
  seoul: {
    bg: '#f6f0e4',
    ink: '#22201c',
    accent: '#b8322a',
    band: ['#2f7d62', '#e8b33a', '#b8322a', '#ffffff', '#1e4b8f'],
    font: 'Gowun Batang',
    localFont: 'Noto Serif KR',
  },
  paris: {
    bg: '#f3eee4',
    ink: '#1d3f8a',
    accent: '#2d5e4c',
    band: ['#2d5e4c', '#1d3f8a'],
    font: 'Libre Caslon Text',
    localFont: 'Fira Sans Condensed',
  },
};

/** A Google Fonts file holding just the glyphs we draw, so the edge function stays small. */
async function loadFont(family: string, weight: number, text: string): Promise<ArrayBuffer> {
  const url = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, '+')}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!src) throw new Error(`No font file for ${family}`);
  return (await fetch(src[1])).arrayBuffer();
}

export default async function handler(req: NextRequest) {
  const slug = new URL(req.url).pathname.split('/').pop() ?? '';
  const guide = guideBySlug(slug);
  const theme = THEMES[slug];
  if (!guide || !theme) return new Response('Not found', { status: 404 });

  const origin = new URL(req.url).origin;
  const visited = guide.places.filter((place) => place.visited).length;
  const photos = guide.gallery.slice(0, 2);
  const stats = `${guide.places.length} places · ${visited} I have been to`;
  const latinText = `${guide.city}City guideThomas Chardonnens${stats}${guide.trip}`;

  const [latin, latinBold, local] = await Promise.all([
    loadFont(theme.font, 400, latinText),
    loadFont(theme.font, 700, latinText),
    loadFont(theme.localFont, 700, guide.local),
  ]);

  const band = (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: 18 }}>
      {theme.band.map((colour, index) => (
        <div key={index} style={{ flex: 1, background: colour }} />
      ))}
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          background: theme.bg,
          color: theme.ink,
          fontFamily: 'Latin',
        }}
      >
        {band}
        <div style={{ display: 'flex', flex: 1, padding: '48px 64px', gap: 48 }}>
          <div
            style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}
          >
            <div
              style={{ fontSize: 26, letterSpacing: 6, textTransform: 'uppercase', opacity: 0.7 }}
            >
              City guide
            </div>
            <div style={{ fontFamily: 'Local', fontSize: 150, lineHeight: 1.05, marginTop: 8 }}>
              {guide.local}
            </div>
            {/* Paris is its own local name; don't print it twice. */}
            {guide.local !== guide.city && (
              <div style={{ fontSize: 64, fontWeight: 700, color: theme.accent, lineHeight: 1.1 }}>
                {guide.city}
              </div>
            )}
            <div style={{ fontSize: 26, marginTop: 28, opacity: 0.8 }}>{stats}</div>
            <div style={{ fontSize: 26, marginTop: 6, opacity: 0.8 }}>{guide.trip}</div>
            <div style={{ fontSize: 24, marginTop: 'auto', opacity: 0.6 }}>Thomas Chardonnens</div>
          </div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            {photos.map((photo, index) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={photo.src}
                src={`${origin}/journey/gallery/${guide.slug}/${photo.src}`}
                width={210}
                height={280}
                style={{
                  objectFit: 'cover',
                  border: '8px solid white',
                  boxShadow: '0 8px 24px rgba(0,0,0,.2)',
                  transform: `rotate(${index ? 4 : -4}deg)`,
                  marginTop: index ? 60 : 0,
                }}
              />
            ))}
          </div>
        </div>
        {band}
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Latin', data: latin, weight: 400 },
        { name: 'Latin', data: latinBold, weight: 700 },
        { name: 'Local', data: local, weight: 700 },
      ],
      headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=604800' },
    }
  );
}
