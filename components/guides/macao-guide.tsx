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

/** Map pin: a round azulejo-blue medallion; ochre when picked. */
const moPin = (place: MapPlace, active: boolean) =>
  `<span style="display:grid;place-items:center;width:${active ? 34 : 26}px;height:${active ? 34 : 26}px;margin:${active ? -2 : 2}px;border-radius:999px;border:2px solid white;outline:2px solid ${BLUE};background:${active ? OCHRE : BLUE};color:${active ? BLUE : 'white'};font:600 ${active ? 15 : 12}px Fraunces,serif;box-shadow:0 2px 6px rgba(0,0,0,.25);transition:all .15s">${place.n}</span>`;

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
      className="group flex scroll-mt-24 flex-col bg-white transition-transform duration-300 hover:-translate-y-1"
      style={{
        border: `2px solid ${BLUE}`,
        boxShadow: active ? `0 0 0 4px ${OCHRE}` : undefined,
      }}
    >
      {place.photo && (
        // Photo framed by a band of tiles.
        <div className="p-2" style={{ backgroundImage: AZULEJO, backgroundSize: '24px 24px' }}>
          <div className="relative aspect-[4/5] overflow-hidden bg-white">
            <Image
              quality={90}
              src={`/journey/guides/${place.photo}`}
              alt={place.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {place.visited && <Postmark />}
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-1.5 px-5 py-4">
        <span
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]"
          style={{ color: BLUE }}
        >
          <span
            className="grid h-5 w-5 place-items-center rounded-full text-[0.7rem] tracking-normal"
            style={{ background: active ? OCHRE : BLUE, color: active ? BLUE : 'white' }}
          >
            {place.n}
          </span>
          {place.area}
        </span>
        <h3 className={`${serif} text-xl font-semibold text-neutral-900`}>{place.name}</h3>
        <p className="text-sm italic leading-relaxed text-neutral-600">{place.what}</p>
        <CopyAddress address={place.address} color={BLUE} className="mt-1 px-2 py-1.5" />
        <a
          href={mapsUrl(place, city)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-block self-start pt-2 text-xs font-semibold underline decoration-2 underline-offset-4"
          style={{ color: BLUE, textDecorationColor: OCHRE }}
        >
          Vamos →
        </a>
      </div>
    </article>
  );
}

/** The album: photos set in tile frames, like pictures on a tiled wall. */
function Album({ guide, onOpen }: { guide: Guide; onOpen: (index: number) => void }) {
  return (
    <section id="album" className="scroll-mt-8">
      <div className="mb-10 flex justify-center">
        <Plaque pt="Álbum" zh="相簿" />
      </div>
      <div className="columns-2 gap-5 md:columns-3">
        {guide.gallery.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => onOpen(index)}
            className="group mb-5 block w-full break-inside-avoid p-1.5 text-left transition-transform duration-300 hover:-translate-y-1"
            style={{
              backgroundImage: AZULEJO,
              backgroundSize: '20px 20px',
              border: `2px solid ${BLUE}`,
            }}
          >
            <span className="block bg-white p-1">
              <Image
                quality={90}
                src={`/journey/gallery/${guide.slug}/${photo.src}`}
                alt={photo.caption}
                width={photo.w}
                height={photo.h}
                sizes="(min-width: 768px) 33vw, 50vw"
                className="h-auto w-full"
              />
              <span
                className={`${serif} block px-1 pb-0.5 pt-1.5 text-sm italic`}
                style={{ color: BLUE }}
              >
                {photo.caption}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

const FAN = ['-8deg', '-3deg', '2deg', '7deg'];

export default function MacaoGuide({ guide }: { guide: Guide }) {
  const { mood, setMood, moods, sections, visitedCount } = useGuideFilter(guide);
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

      <main className={`${serif} mx-auto max-w-7xl px-5 pb-16`}>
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

          {/* Postcards fanned out on the table. */}
          <div className="mt-10 flex justify-center">
            {guide.gallery.slice(0, 4).map((p, index) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setPhoto(index)}
                aria-label={p.caption}
                className="relative -mx-3 w-28 shrink-0 bg-white p-1.5 pb-5 shadow-md transition-transform duration-300 hover:z-10 hover:-translate-y-3 hover:rotate-0 sm:-mx-4 sm:w-40"
                style={{ transform: `rotate(${FAN[index]})`, border: `1px solid ${BLUE}33` }}
              >
                <Image
                  quality={90}
                  src={`/journey/gallery/${guide.slug}/${p.src}`}
                  alt=""
                  width={p.w}
                  height={p.h}
                  sizes="170px"
                  className="aspect-[3/4] w-full object-cover"
                  priority
                />
              </button>
            ))}
          </div>
          <a
            href="#album"
            className="mt-6 inline-block text-sm italic underline decoration-2 underline-offset-4"
            style={{ color: BLUE, textDecorationColor: OCHRE }}
          >
            {guide.gallery.length} postcards in the album ↓
          </a>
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

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,38%)]">
          <div className="flex flex-col gap-16">
            {sections.map(({ mood: key, places }) => (
              <section key={key}>
                <div className="mb-8 flex justify-center">
                  <Plaque pt={MOODS[key].label} zh={MOODS[key].local} />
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
            <div
              className="bg-white p-1.5 lg:sticky lg:top-6"
              style={{
                backgroundImage: AZULEJO,
                backgroundSize: '20px 20px',
                border: `2px solid ${BLUE}`,
              }}
            >
              <div
                className="flex items-center justify-between bg-white px-3 py-1.5 text-sm font-semibold"
                style={{ color: BLUE }}
              >
                <span>
                  Mapa · <span className={han}>地圖</span>
                </span>
                <span className="text-xs italic opacity-80">{onMap.length} lugares</span>
              </div>
              <GuideMap
                places={onMap}
                active={active}
                onSelect={pick}
                mapboxStyle="mapbox://styles/mapbox/light-v11"
                pin={moPin}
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

      <Lightbox
        photos={guide.gallery}
        basePath={`/journey/gallery/${guide.slug}`}
        index={photo}
        onChange={setPhoto}
        backdrop="rgba(18, 38, 80, 0.95)"
        accent={OCHRE}
        captionClassName={`${serif} italic`}
      />
    </div>
  );
}
