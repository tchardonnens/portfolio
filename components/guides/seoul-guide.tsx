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
 * Seoul: hanji paper, the dancheong paint on palace eaves (green, red,
 * blue, yellow), hangul set big, and a red dojang seal on the places I went.
 */

const INK = '#22201c';
const HANJI = '#f6f0e4';
const GREEN = '#2f7d62'; // dancheong rafters
const RED = '#b8322a'; // pillars, seal
const BLUE = '#1e4b8f';
const YELLOW = '#e8b33a';

const latin = "font-['Gowun_Batang']";
const hangul = "font-['Noto_Serif_KR']";

/** The striped band painted under palace eaves. */
function Dancheong() {
  const stripes = [GREEN, YELLOW, RED, 'white', BLUE, GREEN];
  return (
    <div aria-hidden="true" className="flex h-3.5 w-full flex-col">
      {stripes.map((colour, index) => (
        <span key={index} className="flex-1" style={{ background: colour }} />
      ))}
    </div>
  );
}

/** 다녀왔음, "been there", as a square red dojang seal. */
function Seal({ className = '' }: { className?: string }) {
  return (
    <span
      title="Been there"
      className={`${hangul} grid h-14 w-14 rotate-[-8deg] grid-cols-2 place-items-center rounded-[4px] p-1 text-[0.95rem] font-black leading-none text-white shadow-md ${className}`}
      style={{ background: RED, boxShadow: `inset 0 0 0 2px ${HANJI}, inset 0 0 0 3px ${RED}` }}
    >
      {/* Seals read top-to-bottom, right-to-left. */}
      <span>왔</span>
      <span>다</span>
      <span>음</span>
      <span>녀</span>
    </span>
  );
}

/** Map pin: a red pillar-coloured disc ringed in green; yellow when picked. */
const seoulPin = (place: MapPlace, active: boolean) =>
  `<span style="display:grid;place-items:center;width:${active ? 34 : 26}px;height:${active ? 34 : 26}px;margin:${active ? -2 : 2}px;border-radius:999px;border:3px solid ${GREEN};background:${active ? YELLOW : RED};color:${active ? INK : 'white'};font:700 ${active ? 15 : 12}px 'Gowun Batang',serif;box-shadow:0 2px 6px rgba(0,0,0,.25);transition:all .15s">${place.n}</span>`;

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
        borderTop: `6px solid ${active ? YELLOW : GREEN}`,
        boxShadow: active ? `0 0 0 3px ${YELLOW}` : '0 1px 0 rgba(0,0,0,.08), 0 6px 18px rgba(60,40,10,.08)',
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
        <Seal className={`absolute right-3 ${place.photo ? 'top-4' : '-top-5'}`} />
      )}
      <div className="flex flex-1 flex-col gap-1.5 px-5 py-4">
        <span
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]"
          style={{ color: GREEN }}
        >
          <span
            className="grid h-5 min-w-5 place-items-center rounded-full px-1 text-[0.7rem] tracking-normal"
            style={{ background: active ? YELLOW : RED, color: active ? INK : 'white' }}
          >
            {place.n}
          </span>
          {place.area}
        </span>
        <h3 className={`${latin} text-xl font-bold`} style={{ color: INK }}>
          {place.name}
        </h3>
        <p className="text-sm leading-relaxed text-neutral-600">{place.what}</p>
        <CopyAddress address={place.address} color={BLUE} className="mt-1 px-2 py-1.5" />
        <a
          href={mapsUrl(place, city)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto self-start pt-2 text-xs font-semibold underline decoration-2 underline-offset-4"
          style={{ color: RED, textDecorationColor: YELLOW }}
        >
          가자 · Let&apos;s go →
        </a>
      </div>
    </article>
  );
}

function SectionTitle({ ko, en }: { ko: string; en: string }) {
  return (
    <h2 className="mb-8 flex items-baseline gap-3 border-b-2 pb-2" style={{ borderColor: INK }}>
      <span className={`${hangul} text-3xl font-black`} style={{ color: RED }}>
        {ko}
      </span>
      <span className={`${latin} text-lg font-bold`} style={{ color: INK }}>
        {en}
      </span>
    </h2>
  );
}

/** The album: prints mounted on hanji with a strip of dancheong on top. */
function Album({ guide, onOpen }: { guide: Guide; onOpen: (index: number) => void }) {
  return (
    <section id="album" className="scroll-mt-8">
      <SectionTitle ko="사진첩" en="Photo album" />
      <div className="columns-2 gap-5 sm:columns-3 lg:columns-4">
        {guide.gallery.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => onOpen(index)}
            className="group mb-5 block w-full break-inside-avoid bg-white text-left shadow-sm transition-transform duration-300 hover:-translate-y-1"
          >
            <Dancheong />
            <span className="block p-2 pb-2.5">
              <Image
                quality={90}
                src={`/journey/gallery/${guide.slug}/${photo.src}`}
                alt={photo.caption}
                width={photo.w}
                height={photo.h}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="h-auto w-full"
              />
              <span className={`${latin} mt-2 block text-sm text-neutral-700`}>
                {photo.caption}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default function SeoulGuide({ guide }: { guide: Guide }) {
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
    borderColor: INK,
    background: on ? INK : 'white',
    color: on ? HANJI : INK,
  });

  return (
    <div className="min-h-screen text-neutral-800" style={{ background: HANJI }}>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=Noto+Serif+KR:wght@600;900&display=swap"
          rel="stylesheet"
        />
      </Head>

      <Dancheong />
      <div className={`${latin} flex items-center justify-between px-5 py-3 text-sm`}>
        <Link href="/journey" style={{ color: INK }}>
          ← Journeys
        </Link>
        <span>
          <span className={hangul}>어서 오세요</span> · Welcome
        </span>
      </div>

      <main className={`${latin} mx-auto max-w-7xl px-5 pb-16`}>
        <header className="grid items-center gap-10 pt-10 md:grid-cols-[1fr_auto]">
          <div>
            <h1 className="flex items-end gap-5">
              <span
                className={`${hangul} text-8xl font-black leading-none sm:text-9xl`}
                style={{ color: INK }}
              >
                {guide.local}
              </span>
              <span className="pb-2 text-3xl font-bold sm:text-4xl" style={{ color: RED }}>
                {guide.city}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-700">{guide.intro}</p>
            <p
              className="mt-5 inline-block px-3 py-1 text-sm font-bold text-white"
              style={{ background: GREEN }}
            >
              {guide.places.length} places · {visitedCount} with my seal · {guide.trip}
            </p>
            <div>
              <a
                href="#album"
                className="mt-4 inline-block text-sm underline decoration-2 underline-offset-4"
                style={{ color: INK, textDecorationColor: RED }}
              >
                {guide.gallery.length} photos in the album ↓
              </a>
            </div>
          </div>

          {/* Three prints, hung like a folding screen. */}
          <div className="flex gap-2">
            {guide.gallery.slice(0, 3).map((p, index) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setPhoto(index)}
                aria-label={p.caption}
                className={`w-24 bg-white p-1 shadow-md transition-transform duration-300 hover:-translate-y-2 sm:w-32 ${index === 1 ? 'mt-8' : ''}`}
                style={{ borderTop: `5px solid ${[GREEN, RED, BLUE][index]}` }}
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
        </header>

        <nav className="mt-12 flex flex-wrap items-center gap-2" aria-label="Filter places">
          <button
            type="button"
            onClick={() => setMood('all')}
            aria-pressed={mood === 'all'}
            className="border-2 px-4 py-1.5 text-sm font-bold transition-colors"
            style={chip(mood === 'all')}
          >
            <span className={hangul}>전부</span> · All
          </button>
          {moods.map(([key]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMood(key)}
              aria-pressed={mood === key}
              className="border-2 px-4 py-1.5 text-sm font-bold transition-colors"
              style={chip(mood === key)}
            >
              <span className={hangul}>{MOODS[key].local}</span> · {MOODS[key].label}
            </button>
          ))}
          <label className="ml-2 inline-flex cursor-pointer items-center gap-2 text-sm font-bold">
            <input
              type="checkbox"
              checked={beenOnly}
              onChange={(event) => setBeenOnly(event.target.checked)}
              style={{ accentColor: RED }}
            />
            Only the ones with my seal
          </label>
        </nav>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,38%)]">
          <div className="flex flex-col gap-16">
            {sections.map(({ mood: key, places }) => (
              <section key={key}>
                <SectionTitle ko={MOODS[key].local} en={MOODS[key].label} />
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
            <div className="bg-white shadow-sm lg:sticky lg:top-6">
              <Dancheong />
              <div
                className="flex items-center justify-between px-3 py-1.5 text-sm font-bold"
                style={{ color: INK }}
              >
                <span>
                  <span className={hangul}>지도</span> · Map
                </span>
                <span className="text-xs font-normal opacity-70">{onMap.length} places</span>
              </div>
              <GuideMap
                places={onMap}
                active={active}
                onSelect={pick}
                mapboxStyle="mapbox://styles/mapbox/light-v11"
                pin={seoulPin}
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
        className={`${latin} flex flex-wrap items-center justify-center gap-6 px-5 py-8 text-sm`}
        style={{ color: INK }}
      >
        <Link href="/journey" style={{ color: INK }}>
          ← Back to the board
        </Link>
        {sibling && (
          <Link href={`/journey/${sibling.slug}`} style={{ color: INK }}>
            On to {sibling.city} →
          </Link>
        )}
      </footer>
      <Dancheong />

      <Lightbox
        photos={guide.gallery}
        basePath={`/journey/gallery/${guide.slug}`}
        index={photo}
        onChange={setPhoto}
        backdrop="rgba(34, 32, 28, 0.95)"
        accent={YELLOW}
        captionClassName={latin}
      />
    </div>
  );
}
