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
 * Hong Kong: cream paper, tram green and minibus red, bilingual signage,
 * sticker cards and a red chop seal on the places I went to.
 */

const INK = '#1c1b19';
const GREEN = '#0f6b4c'; // Ding Ding tram
const RED = '#d8321f'; // minibus roof, chop seal
const PINK = '#ff4f8b'; // a little neon

const latin = "font-['Bricolage_Grotesque']";
const han = "font-['Noto_Sans_HK']";

/** 到此一遊 — "was here", stamped like a red chop seal. */
function Seal({ className = '' }: { className?: string }) {
  return (
    <span
      title="Been there"
      className={`${han} grid h-12 w-12 grid-cols-2 place-items-center rounded-[5px] border-2 border-white/80 p-0.5 text-[0.95rem] font-black leading-none text-white shadow-md ${className}`}
      style={{ background: RED }}
    >
      {/* Seals read top-to-bottom, right-to-left. */}
      <span>遊</span>
      <span>到</span>
      <span>一</span>
      <span>此</span>
    </span>
  );
}

function OpenSign() {
  return (
    <span
      aria-hidden="true"
      className={`${han} inline-flex rotate-[-6deg] items-center gap-2 rounded-lg border-2 px-3 py-1 text-sm font-bold`}
      style={{
        borderColor: PINK,
        color: PINK,
        boxShadow: `0 0 0 1px ${PINK}33, 0 0 14px ${PINK}55, inset 0 0 10px ${PINK}33`,
        textShadow: `0 0 8px ${PINK}88`,
      }}
    >
      營業中 <span className={`${latin} tracking-widest`}>OPEN</span>
    </span>
  );
}

/** Map pin: a numbered minibus-red tag; tram green when picked. */
const hkPin = (place: MapPlace, active: boolean) =>
  `<span style="display:grid;place-items:center;width:${active ? 34 : 26}px;height:${active ? 34 : 26}px;margin:${active ? -2 : 2}px;border-radius:7px;border:2px solid ${INK};background:${active ? GREEN : RED};color:white;font:800 ${active ? 15 : 12}px 'Bricolage Grotesque',sans-serif;box-shadow:2px 2px 0 ${INK};transition:all .15s">${place.n}</span>`;

const placeId = (name: string) => `place-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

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
      className="group relative flex scroll-mt-24 flex-col rounded-xl border-2 bg-white transition-transform duration-200 hover:-translate-y-1"
      style={{
        borderColor: active ? GREEN : INK,
        boxShadow: `4px 4px 0 ${active ? GREEN : INK}`,
      }}
    >
      {place.photo && (
        <div className="relative m-2 mb-0 aspect-[4/3] overflow-hidden rounded-lg">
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
        <Seal
          className={`absolute -right-3 ${place.photo ? '-top-3 rotate-[8deg]' : '-top-4 rotate-[-6deg]'}`}
        />
      )}
      <div className="flex flex-1 flex-col gap-1.5 px-4 py-3">
        <span
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
          style={{ color: GREEN }}
        >
          <span
            className="grid h-5 min-w-5 place-items-center rounded px-1 text-[0.7rem] text-white"
            style={{ background: active ? GREEN : RED }}
          >
            {place.n}
          </span>
          {place.area}
        </span>
        <h3 className={`${latin} text-lg font-bold leading-snug`} style={{ color: INK }}>
          {place.name}
        </h3>
        <p className="text-sm leading-relaxed text-neutral-600">{place.what}</p>
        <CopyAddress
          address={place.address}
          color={GREEN}
          className="mt-1 rounded-lg px-2 py-1.5"
        />
        <a
          href={mapsUrl(place, city)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto self-start pt-1 text-xs font-semibold no-underline hover:underline"
          style={{ color: RED }}
        >
          Take me there →
        </a>
      </div>
    </article>
  );
}

const TILTS = ['-2.5deg', '1.5deg', '-1deg', '2.5deg', '-1.5deg', '1deg'];

/** Photos as stickers slapped on a wall, slightly crooked. */
function Album({ guide, onOpen }: { guide: Guide; onOpen: (index: number) => void }) {
  return (
    <section id="album" className="scroll-mt-8">
      <h2
        className="mb-8 inline-flex items-baseline gap-3 rounded-xl px-4 py-2 text-white"
        style={{ background: RED }}
      >
        <span className={`${han} text-2xl font-black`}>相簿</span>
        <span className="text-lg font-bold">Photo album</span>
      </h2>
      <div className="columns-2 gap-5 sm:columns-3 lg:columns-4">
        {guide.gallery.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => onOpen(index)}
            className="group mb-5 block w-full break-inside-avoid rounded-lg border-2 bg-white p-1.5 pb-2 text-left transition-transform duration-200 hover:z-10 hover:rotate-0 hover:scale-[1.03]"
            style={{
              borderColor: INK,
              boxShadow: `3px 3px 0 ${INK}`,
              transform: `rotate(${TILTS[index % TILTS.length]})`,
            }}
          >
            <Image
              quality={90}
              src={`/journey/gallery/${guide.slug}/${photo.src}`}
              alt={photo.caption}
              width={photo.w}
              height={photo.h}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="h-auto w-full rounded"
            />
            <span className="mt-1.5 block px-1 text-xs font-semibold text-neutral-700">
              {photo.caption}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default function HongKongGuide({ guide }: { guide: Guide }) {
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

  const chip = (active: boolean) => ({
    borderColor: INK,
    background: active ? GREEN : 'white',
    color: active ? 'white' : INK,
    boxShadow: active ? 'none' : `2px 2px 0 ${INK}`,
  });

  return (
    <div className={`${latin} min-h-screen`} style={{ background: '#fff8ec', color: INK }}>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Noto+Sans+HK:wght@500;700;900&display=swap"
          rel="stylesheet"
        />
      </Head>

      {/* Tram-green strip */}
      <div
        className="flex items-center justify-between px-5 py-2 text-sm font-semibold text-white"
        style={{ background: GREEN }}
      >
        <Link href="/journey" className="text-white hover:text-white">
          ← Journeys
        </Link>
        <span className={han}>叮叮 · Ding ding</span>
      </div>

      <main className="mx-auto max-w-7xl px-5 pb-20">
        <header className="pt-14 text-center">
          <OpenSign />
          <h1 className="mt-6 flex flex-wrap items-baseline justify-center gap-x-4">
            <span className={`${han} text-7xl font-black sm:text-8xl`} style={{ color: RED }}>
              {guide.local}
            </span>
            <span className="text-5xl font-extrabold tracking-tight sm:text-6xl">{guide.city}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-neutral-700">
            {guide.intro}
          </p>
          <p className="mt-5 text-sm font-semibold text-neutral-600">
            {guide.places.length} places · {visitedCount} with my seal on · {guide.trip}
          </p>

          {/* A handful of photos up top; the rest are in the album. */}
          <div className="mt-10 flex justify-center">
            {guide.gallery.slice(0, 5).map((p, index) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setPhoto(index)}
                aria-label={p.caption}
                className={`relative -mx-2 w-24 shrink-0 rounded-lg border-2 bg-white p-1 transition-transform duration-200 hover:z-10 hover:-translate-y-2 hover:rotate-0 sm:-mx-3 sm:w-36 ${index > 2 ? 'hidden sm:block' : ''}`}
                style={{
                  borderColor: INK,
                  boxShadow: `3px 3px 0 ${INK}`,
                  transform: `rotate(${TILTS[index]})`,
                }}
              >
                <Image
                  quality={90}
                  src={`/journey/gallery/${guide.slug}/${p.src}`}
                  alt=""
                  width={p.w}
                  height={p.h}
                  sizes="150px"
                  className="aspect-[3/4] w-full rounded object-cover"
                  priority
                />
              </button>
            ))}
          </div>
          <a
            href="#album"
            className="mt-5 inline-block text-sm font-semibold underline decoration-2 underline-offset-4"
            style={{ color: RED }}
          >
            {guide.gallery.length} photos in the album ↓
          </a>
        </header>

        <nav className="mt-12" aria-label="Filter places">
          <p className="mb-3 text-center text-sm font-semibold">Hungry? Thirsty? Curious?</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setMood('all')}
              aria-pressed={mood === 'all'}
              className="rounded-lg border-2 px-3 py-1.5 text-sm font-semibold transition-colors"
              style={chip(mood === 'all')}
            >
              <span className={han}>全部</span> All
            </button>
            {moods.map(([key]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMood(key)}
                aria-pressed={mood === key}
                className="rounded-lg border-2 px-3 py-1.5 text-sm font-semibold transition-colors"
                style={chip(mood === key)}
              >
                <span className={han} style={{ color: mood === key ? 'white' : RED }}>
                  {MOODS[key].local}
                </span>{' '}
                {MOODS[key].label}
              </button>
            ))}
          </div>
          <label className="mt-4 flex cursor-pointer items-center justify-center gap-2 text-sm">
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
          <div className="flex flex-col gap-14">
            {sections.map(({ mood: key, places }) => (
              <section key={key}>
                <h2
                  className="mb-6 inline-flex items-baseline gap-3 rounded-xl px-4 py-2 text-white"
                  style={{ background: GREEN }}
                >
                  <span className={`${han} text-2xl font-black`}>{MOODS[key].local}</span>
                  <span className="text-lg font-bold">{MOODS[key].label}</span>
                </h2>
                <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2">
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
            {sections.length === 0 && <p className="text-center">Nothing here yet.</p>}
          </div>

          {/* The map rides along on the right while the list scrolls. */}
          <aside className="order-first lg:order-none">
            <div
              className="overflow-hidden rounded-xl border-2 lg:sticky lg:top-6"
              style={{ borderColor: INK, boxShadow: `4px 4px 0 ${INK}` }}
            >
              <div
                className={`${han} flex items-center justify-between px-3 py-1.5 text-sm font-bold text-white`}
                style={{ background: GREEN }}
              >
                <span>地圖 · Map</span>
                <span className={`${latin} text-xs font-semibold opacity-80`}>
                  {onMap.length} places · tap a pin
                </span>
              </div>
              <GuideMap
                places={onMap}
                active={active}
                onSelect={pick}
                mapboxStyle="mapbox://styles/mapbox/streets-v12"
                pin={hkPin}
                className="h-72 w-full lg:h-[calc(100vh-6rem)]"
              />
            </div>
          </aside>
        </div>

        <div className="mt-20">
          <Album guide={guide} onOpen={setPhoto} />
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-center gap-6 text-sm font-semibold">
          <Link href="/journey" className="underline decoration-2 underline-offset-4">
            ← Back to the board
          </Link>
          {sibling && (
            <Link
              href={`/journey/${sibling.slug}`}
              className="rounded-lg border-2 px-3 py-1.5 no-underline"
              style={{ borderColor: INK, boxShadow: `2px 2px 0 ${INK}` }}
            >
              Ferry to <span className={han}>{sibling.local}</span> {sibling.city} →
            </Link>
          )}
        </footer>
      </main>

      <Lightbox
        photos={guide.gallery}
        basePath={`/journey/gallery/${guide.slug}`}
        index={photo}
        onChange={setPhoto}
        backdrop="rgba(15, 40, 30, 0.94)"
        accent={PINK}
        captionClassName={`${latin} font-semibold`}
      />
    </div>
  );
}
