import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { Guide, MOODS, Place, guideBySlug, mapsUrl } from '../../lib/guides';
import { useGuideFilter } from './use-guide-filter';

/*
 * Macao: azulejo blue on white, the wavy calçada of Senado Square,
 * Portuguese-and-Chinese street plaques, Senado yellow, and a postmark.
 */

const BLUE = '#1f4e9c';
const OCHRE = '#f2c14e'; // Senado Square facades
const PAPER = '#fffdf6';

const serif = "font-['Fraunces']";
const han = "font-['Noto_Serif_HK']";

// The black-and-white wave pavement, drawn in azulejo blue.
const CALCADA = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='24' viewBox='0 0 80 24'><path d='M0 12 Q10 0 20 12 T40 12 T60 12 T80 12' fill='none' stroke='${BLUE}' stroke-width='5'/></svg>`
)}")`;

// A small azulejo tile: four petals around a dot.
const AZULEJO = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'><rect width='48' height='48' fill='white'/><g fill='${BLUE}'><circle cx='24' cy='24' r='4'/><ellipse cx='24' cy='11' rx='4' ry='8'/><ellipse cx='24' cy='37' rx='4' ry='8'/><ellipse cx='11' cy='24' rx='8' ry='4'/><ellipse cx='37' cy='24' rx='8' ry='4'/><path d='M0 0h8L0 8zM48 0h-8l8 8zM0 48h8l-8-8zM48 48h-8l8-8z'/></g></svg>`
)}")`;

function Calcada() {
  return (
    <div
      aria-hidden="true"
      className="h-6 w-full opacity-80"
      style={{
        backgroundImage: CALCADA,
        backgroundRepeat: 'repeat-x',
        backgroundSize: '80px 24px',
      }}
    />
  );
}

/** A Macanese street plaque: white tile, blue double border, two languages. */
function Plaque({ pt, zh, big = false }: { pt: string; zh: string; big?: boolean }) {
  return (
    <span
      className={`inline-flex flex-col items-center rounded-sm bg-white px-6 ${big ? 'py-4' : 'py-2'}`}
      style={{
        color: BLUE,
        border: `3px double ${BLUE}`,
        outline: `2px solid ${BLUE}`,
        outlineOffset: 3,
      }}
    >
      <span
        className={`${serif} ${big ? 'text-5xl sm:text-6xl' : 'text-2xl'} font-semibold italic`}
      >
        {pt}
      </span>
      <span
        className={`${han} ${big ? 'mt-1 text-2xl' : 'text-base'} font-semibold tracking-[0.3em]`}
      >
        {zh}
      </span>
    </span>
  );
}

/** Round postmark for places I went to. */
function Postmark() {
  return (
    <span
      title="Been there"
      className="absolute right-3 top-3 grid h-16 w-16 rotate-[-12deg] place-items-center rounded-full bg-white/85 text-center leading-tight"
      style={{
        color: BLUE,
        border: `2px solid ${BLUE}`,
        boxShadow: `inset 0 0 0 3px white, inset 0 0 0 4px ${BLUE}`,
      }}
    >
      <span className={`${serif} text-[0.6rem] font-semibold uppercase tracking-wider`}>
        Estive
        <br />
        aqui
        <br />
        <span className={`${han} text-[0.6rem]`}>到此</span>
      </span>
    </span>
  );
}

function PlaceCard({ place, city }: { place: Place; city: string }) {
  return (
    <a
      href={mapsUrl(place, city)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col bg-white no-underline transition-transform duration-300 hover:-translate-y-1 hover:no-underline"
      style={{ border: `2px solid ${BLUE}` }}
    >
      {place.photo && (
        // Photo framed by a band of tiles.
        <div className="p-2" style={{ backgroundImage: AZULEJO, backgroundSize: '24px 24px' }}>
          <div className="relative aspect-[4/5] overflow-hidden bg-white">
            <Image
              src={`/journey/guides/${place.photo}`}
              alt={place.name}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {place.visited && <Postmark />}
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-1 px-5 py-4">
        <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: BLUE }}>
          {place.area}
        </span>
        <h3 className={`${serif} text-xl font-semibold text-neutral-900`}>{place.name}</h3>
        <p className="text-sm italic leading-relaxed text-neutral-600">{place.what}</p>
        <span
          className="mt-auto inline-block self-start pt-3 text-xs font-semibold underline decoration-2 underline-offset-4"
          style={{ color: BLUE, textDecorationColor: OCHRE }}
        >
          Vamos →
        </span>
      </div>
    </a>
  );
}

export default function MacaoGuide({ guide }: { guide: Guide }) {
  const { mood, setMood, moods, sections, visitedCount } = useGuideFilter(guide);
  const sibling = guide.sibling ? guideBySlug(guide.sibling) : undefined;

  const chip = (active: boolean) => ({
    borderColor: BLUE,
    background: active ? BLUE : 'white',
    color: active ? 'white' : BLUE,
  });

  return (
    <div className="min-h-screen text-neutral-800" style={{ background: PAPER }}>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&family=Noto+Serif+HK:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="flex items-center justify-between px-5 py-3 text-sm" style={{ color: BLUE }}>
        <Link href="/journey" className={`${serif} italic`} style={{ color: BLUE }}>
          ← Journeys
        </Link>
        <span className={`${serif} italic`}>
          Bem-vindo · <span className={han}>歡迎</span>
        </span>
      </div>
      <Calcada />

      <main className={`${serif} mx-auto max-w-5xl px-5 pb-16`}>
        <header className="flex flex-col items-center pt-14 text-center">
          <Plaque pt="Macau" zh={guide.local} big />
          <p className="mx-auto mt-8 max-w-lg text-lg italic leading-relaxed text-neutral-700">
            {guide.intro}
          </p>
          <p
            className="mt-5 inline-block px-3 py-1 text-sm font-semibold"
            style={{ background: OCHRE, color: '#3b2a05' }}
          >
            {guide.places.length} places · {visitedCount} postmarked · {guide.trip}
          </p>
        </header>

        <nav className="mt-12 flex flex-wrap justify-center gap-2" aria-label="Filter places">
          <button
            type="button"
            onClick={() => setMood('all')}
            aria-pressed={mood === 'all'}
            className="border-2 px-4 py-1.5 text-sm font-semibold transition-colors"
            style={chip(mood === 'all')}
          >
            Tudo · <span className={han}>全部</span>
          </button>
          {moods.map(([key]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMood(key)}
              aria-pressed={mood === key}
              className="border-2 px-4 py-1.5 text-sm font-semibold transition-colors"
              style={chip(mood === key)}
            >
              {MOODS[key].label} · <span className={han}>{MOODS[key].local}</span>
            </button>
          ))}
        </nav>

        <div className="mt-14 flex flex-col gap-16">
          {sections.map(({ mood: key, places }) => (
            <section key={key}>
              <div className="mb-8 flex justify-center">
                <Plaque pt={MOODS[key].label} zh={MOODS[key].local} />
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {places.map((place) => (
                  <PlaceCard key={place.name} place={place} city={guide.city} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Calcada />
      <footer
        className={`${serif} flex flex-wrap items-center justify-center gap-6 px-5 py-8 text-sm italic`}
        style={{ color: BLUE }}
      >
        <Link href="/journey" style={{ color: BLUE }}>
          ← Back to the board
        </Link>
        {sibling && (
          <Link href={`/journey/${sibling.slug}`} style={{ color: BLUE }}>
            Ferry back to <span className={han}>{sibling.local}</span> {sibling.city} →
          </Link>
        )}
      </footer>
    </div>
  );
}
