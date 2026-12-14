import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Guide, MOODS, Place, guideBySlug, mapsUrl } from '../../lib/guides';
import CopyAddress from './copy-address';
import GuideMap, { MapPlace } from './guide-map';
import Lightbox from './lightbox';
import { useGuideFilter } from './use-guide-filter';

/*
 * Paris: Haussmann stone, the blue enamel street plaques with their green
 * frame, Guimard métro green, and an old cream métro ticket on the places I go.
 */

const STONE = '#f3eee4';
const ENAMEL = '#1d3f8a'; // street plaque blue
const GUIMARD = '#2d5e4c'; // métro entrance green
const TICKET = '#e9dfb8';
const INK = '#1b1b1b';

const plaque = "font-['Fira_Sans_Condensed']";
const serif = "font-['Libre_Caslon_Text']";

/** A Paris street plaque: enamel blue, white rule, green frame. */
function Plaque({ small, big, size = 'md' }: { small?: string; big: string; size?: 'md' | 'lg' }) {
  return (
    <span
      className={`${plaque} inline-flex flex-col items-center rounded-md px-5 text-white ${size === 'lg' ? 'py-4' : 'py-2'}`}
      style={{
        background: ENAMEL,
        border: `3px solid ${GUIMARD}`,
        boxShadow: `inset 0 0 0 3px ${ENAMEL}, inset 0 0 0 5px white`,
      }}
    >
      {small && (
        <span
          className={`${size === 'lg' ? 'text-base' : 'text-[0.65rem]'} font-semibold uppercase tracking-[0.3em] opacity-90`}
        >
          {small}
        </span>
      )}
      <span
        className={`${size === 'lg' ? 'text-6xl sm:text-7xl' : 'text-xl'} font-bold uppercase tracking-wide`}
      >
        {big}
      </span>
    </span>
  );
}

/** A métro ticket, punched: the places I go back to. */
function Ticket({ className = '' }: { className?: string }) {
  return (
    <span
      title="Been there"
      className={`${plaque} flex h-9 w-24 rotate-[-6deg] flex-col justify-center rounded-[3px] px-2 text-[0.6rem] font-semibold uppercase leading-tight shadow-md ${className}`}
      style={{
        background: TICKET,
        color: GUIMARD,
        borderLeft: `6px solid ${GUIMARD}`,
        backgroundImage: `radial-gradient(circle at 88% 50%, ${STONE} 3px, transparent 3.5px)`,
      }}
    >
      <span className="tracking-widest">Ticket t+</span>
      <span className="text-[0.7rem] text-neutral-800">Testé ✓</span>
    </span>
  );
}

/** Map pin: an enamel-blue roundel; métro green when picked. */
const parisPin = (place: MapPlace, active: boolean) =>
  `<span style="display:grid;place-items:center;width:${active ? 34 : 26}px;height:${active ? 34 : 26}px;margin:${active ? -2 : 2}px;border-radius:999px;border:2px solid white;outline:2px solid ${GUIMARD};background:${active ? GUIMARD : ENAMEL};color:white;font:700 ${active ? 15 : 12}px 'Fira Sans Condensed',sans-serif;box-shadow:0 2px 6px rgba(0,0,0,.25);transition:all .15s">${place.n}</span>`;

const placeId = (name: string) =>
  `place-${name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9]+/g, '-')}`;

function PlaceCard({
  place,
  city,
  active,
  onHover,
}: {
  place: MapPlace;
  city: string;
  active: boolean;
  onHover: (name: string | null) => void;
}) {
  return (
    <article
      id={placeId(place.name)}
      onMouseEnter={() => onHover(place.name)}
      className="group relative flex scroll-mt-24 flex-col bg-white transition-transform duration-300 hover:-translate-y-1"
      style={{
        border: `1px solid ${active ? GUIMARD : '#d9d1c1'}`,
        boxShadow: active ? `0 0 0 3px ${GUIMARD}` : '0 6px 18px rgba(40,30,10,.07)',
      }}
    >
      {place.photo && (
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            quality={90}
            src={`/journey/guides/${place.photo}`}
            alt={place.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      {place.visited && (
        <Ticket className={`absolute right-3 ${place.photo ? 'top-4' : '-top-4'}`} />
      )}
      <div className="flex flex-1 flex-col gap-1.5 px-5 py-4">
        <span
          className={`${plaque} flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]`}
          style={{ color: GUIMARD }}
        >
          <span
            className="grid h-5 min-w-5 place-items-center rounded-full px-1 text-[0.7rem] tracking-normal text-white"
            style={{ background: active ? GUIMARD : ENAMEL }}
          >
            {place.n}
          </span>
          {place.area} arr.
        </span>
        <h3 className={`${serif} text-xl font-bold`} style={{ color: INK }}>
          {place.name}
        </h3>
        <p className={`${serif} text-sm italic leading-relaxed text-neutral-600`}>{place.what}</p>
        <CopyAddress address={place.address} color={ENAMEL} className="mt-1 px-2 py-1.5" />
        <a
          href={mapsUrl(place, city)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${plaque} mt-auto self-start pt-2 text-xs font-semibold uppercase tracking-wider underline decoration-2 underline-offset-4`}
          style={{ color: ENAMEL, textDecorationColor: GUIMARD }}
        >
          On y va →
        </a>
      </div>
    </article>
  );
}

/** The album: prints with a white border, pinned up like a bistro wall. */
function Album({ guide, onOpen }: { guide: Guide; onOpen: (index: number) => void }) {
  return (
    <section id="album" className="scroll-mt-8">
      <div className="mb-10 flex justify-center">
        <Plaque small="Album" big="Photos" />
      </div>
      <div className="columns-2 gap-5 sm:columns-3 lg:columns-4">
        {guide.gallery.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => onOpen(index)}
            className="group mb-5 block w-full break-inside-avoid bg-white p-2 pb-3 text-left shadow-sm transition-transform duration-300 hover:-translate-y-1"
          >
            <Image
              quality={90}
              src={`/journey/gallery/${guide.slug}/${photo.src}`}
              alt={photo.caption}
              width={photo.w}
              height={photo.h}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="h-auto w-full"
            />
            <span className={`${serif} mt-2 block text-sm italic text-neutral-700`}>
              {photo.caption}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default function ParisGuide({ guide }: { guide: Guide }) {
  const { mood, setMood, beenOnly, setBeenOnly, moods, sections, visitedCount } =
    useGuideFilter(guide);
  const sibling = guide.sibling ? guideBySlug(guide.sibling) : undefined;
  const [photo, setPhoto] = useState<number | null>(null);
  const [active, setActive] = useState<string | null>(null);

  // One number per place, shared by the cards and the map pins.
  const numbered = useMemo(
    () => new Map(guide.places.map((place, index) => [place.name, index + 1])),
    [guide]
  );
  const withNumber = (place: Place): MapPlace => ({ ...place, n: numbered.get(place.name) ?? 0 });
  const onMap = sections.flatMap((section) => section.places.map(withNumber));

  const pick = (name: string) => {
    setActive(name);
    document.getElementById(placeId(name))?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const chip = (on: boolean) => ({
    borderColor: ENAMEL,
    background: on ? ENAMEL : 'white',
    color: on ? 'white' : ENAMEL,
  });

  return (
    <div className="min-h-screen text-neutral-800" style={{ background: STONE }}>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Sans+Condensed:wght@500;600;700&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="h-2 w-full" style={{ background: GUIMARD }} />
      <div
        className={`${plaque} flex items-center justify-between px-5 py-3 text-sm uppercase tracking-wider`}
      >
        <Link href="/journey" style={{ color: ENAMEL }}>
          ← Journeys
        </Link>
        <span style={{ color: GUIMARD }}>Bienvenue</span>
      </div>

      <main className="mx-auto max-w-7xl px-5 pb-16">
        <header className="flex flex-col items-center pt-10 text-center">
          <Plaque small="Ville de" big={guide.city} size="lg" />
          <p
            className={`${serif} mx-auto mt-8 max-w-xl text-lg italic leading-relaxed text-neutral-700`}
          >
            {guide.intro}
          </p>
          <p
            className={`${plaque} mt-5 inline-block px-3 py-1 text-sm font-semibold uppercase tracking-wider text-white`}
            style={{ background: GUIMARD }}
          >
            {guide.places.length} places · {visitedCount} tested · {guide.trip}
          </p>

          {/* A row of prints, like the menu photos in a bistro window. */}
          <div className="mt-10 flex justify-center gap-3">
            {guide.gallery.slice(0, 4).map((p, index) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setPhoto(index)}
                aria-label={p.caption}
                className="w-20 bg-white p-1 shadow-md transition-transform duration-300 hover:-translate-y-2 sm:w-32"
              >
                <Image
                  quality={90}
                  src={`/journey/gallery/${guide.slug}/${p.src}`}
                  alt=""
                  width={p.w}
                  height={p.h}
                  sizes="140px"
                  className="aspect-[3/4] w-full object-cover"
                  priority
                />
              </button>
            ))}
          </div>
          <a
            href="#album"
            className={`${serif} mt-6 inline-block text-sm italic underline decoration-2 underline-offset-4`}
            style={{ color: ENAMEL, textDecorationColor: GUIMARD }}
          >
            {guide.gallery.length} photos in the album ↓
          </a>
        </header>

        <nav
          className={`${plaque} mt-12 flex flex-wrap items-center justify-center gap-2`}
          aria-label="Filter places"
        >
          <button
            type="button"
            onClick={() => setMood('all')}
            aria-pressed={mood === 'all'}
            className="rounded-sm border-2 px-4 py-1.5 text-sm font-semibold uppercase tracking-wide transition-colors"
            style={chip(mood === 'all')}
          >
            Tout · All
          </button>
          {moods.map(([key]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMood(key)}
              aria-pressed={mood === key}
              className="rounded-sm border-2 px-4 py-1.5 text-sm font-semibold uppercase tracking-wide transition-colors"
              style={chip(mood === key)}
            >
              {MOODS[key].local}
            </button>
          ))}
          <label className="ml-2 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold uppercase tracking-wide">
            <input
              type="checkbox"
              checked={beenOnly}
              onChange={(event) => setBeenOnly(event.target.checked)}
              style={{ accentColor: GUIMARD }}
            />
            Only the tested ones
          </label>
        </nav>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,38%)]">
          <div className="flex flex-col gap-16">
            {sections.map(({ mood: key, places }) => (
              <section key={key}>
                <div className="mb-8 flex items-center gap-4">
                  <Plaque small={MOODS[key].label} big={MOODS[key].local} />
                </div>
                <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2">
                  {places.map((place) => (
                    <PlaceCard
                      key={place.name}
                      place={withNumber(place)}
                      city={guide.city}
                      active={active === place.name}
                      onHover={setActive}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* The map rides along on the right while the list scrolls. */}
          <aside className="order-first lg:order-none">
            <div className="bg-white lg:sticky lg:top-6" style={{ border: `3px solid ${GUIMARD}` }}>
              <div
                className={`${plaque} flex items-center justify-between px-3 py-1.5 text-sm font-semibold uppercase tracking-wider text-white`}
                style={{ background: ENAMEL }}
              >
                <span>Plan · Map</span>
                <span className="text-xs opacity-80">{onMap.length} places</span>
              </div>
              <GuideMap
                places={onMap}
                active={active}
                onSelect={pick}
                mapboxStyle="mapbox://styles/mapbox/light-v11"
                pin={parisPin}
                tiles="https://{s}.basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}{r}.png"
                className="h-72 w-full lg:h-[calc(100vh-7rem)]"
              />
            </div>
          </aside>
        </div>

        <div className="mt-20">
          <Album guide={guide} onOpen={setPhoto} />
        </div>
      </main>

      <footer
        className={`${plaque} flex flex-wrap items-center justify-center gap-6 px-5 py-8 text-sm uppercase tracking-wider`}
        style={{ color: ENAMEL }}
      >
        <Link href="/journey" style={{ color: ENAMEL }}>
          ← Back to the board
        </Link>
        {sibling && (
          <Link href={`/journey/${sibling.slug}`} style={{ color: ENAMEL }}>
            On to {sibling.city} →
          </Link>
        )}
      </footer>
      <div className="h-2 w-full" style={{ background: GUIMARD }} />

      <Lightbox
        photos={guide.gallery}
        basePath={`/journey/gallery/${guide.slug}`}
        index={photo}
        onChange={setPhoto}
        backdrop="rgba(18, 30, 60, 0.95)"
        accent={TICKET}
        captionClassName={`${serif} italic`}
      />
    </div>
  );
}
