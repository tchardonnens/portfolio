import type { GetStaticPaths, GetStaticProps } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import CustomHead from '../../components/head';
import { GUIDES, Guide, MOODS, Mood, Place, guideBySlug, mapsUrl } from '../../lib/guides';

type Props = { slug: string };

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: GUIDES.map((guide) => ({ params: { slug: guide.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => ({
  props: { slug: String(params?.slug) },
});

const LABEL = 'text-[0.7rem] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-500';

function Stat({ value, label }: { value: number | string; label: string }) {
  return (
    <span className="whitespace-nowrap">
      <b className="font-semibold text-neutral-800 dark:text-neutral-100">{value}</b>{' '}
      <span className="text-neutral-500 dark:text-neutral-400">{label}</span>
    </span>
  );
}

const Separator = () => (
  <span aria-hidden="true" className="h-3 w-px bg-neutral-300 dark:bg-neutral-700" />
);

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={[
        'rounded-full border-2 px-3.5 py-1.5 text-xs transition-colors duration-200',
        active
          ? 'border-orange-500 bg-orange-500/10 text-neutral-900 dark:text-neutral-100'
          : 'border-neutral-200 bg-white text-neutral-600 hover:border-orange-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400',
      ].join(' ')}
    >
      {children}
    </button>
  );
}

function PhotoCard({ place, city }: { place: Place; city: string }) {
  const mood = MOODS[place.mood];
  return (
    <a
      href={mapsUrl(place, city)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-2xl border-2 border-neutral-200 bg-white no-underline transition-colors duration-200 hover:border-orange-500 hover:no-underline dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-orange-500"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-950/60">
        <Image
          src={`/journey/guides/${place.photo}`}
          alt={place.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {place.visited && (
          <span className="absolute left-3 top-3 rounded-full bg-neutral-950/70 px-2.5 py-1 text-[0.625rem] uppercase tracking-[0.18em] text-orange-400 backdrop-blur">
            ★ Been there
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 px-5 py-4">
        <span className={LABEL}>
          {mood.label === place.area ? mood.label : `${mood.label} · ${place.area}`}
        </span>
        <h3 className="font-['Schibsted_Grotesk'] text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          {place.name}
        </h3>
        <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {place.what}
        </p>
        <span className="mt-auto pt-2 text-[0.7rem] uppercase tracking-[0.2em] text-neutral-400 transition-colors group-hover:text-orange-500 dark:text-neutral-600">
          Open in Maps →
        </span>
      </div>
    </a>
  );
}

/** Places without a photo: a compact tile, so they do not leave empty frames. */
function CompactCard({ place, city }: { place: Place; city: string }) {
  return (
    <a
      href={mapsUrl(place, city)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-1.5 rounded-2xl border-2 border-neutral-200 bg-white px-5 py-4 no-underline transition-colors duration-200 hover:border-orange-500 hover:no-underline dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-orange-500"
    >
      <span className="flex items-center justify-between gap-2">
        <span className={LABEL}>{place.area}</span>
        {place.visited && (
          <span className="text-[0.625rem] uppercase tracking-[0.18em] text-orange-500">
            ★ Been there
          </span>
        )}
      </span>
      <span className="flex items-baseline justify-between gap-3">
        <h3 className="font-['Schibsted_Grotesk'] text-base font-semibold text-neutral-900 dark:text-neutral-100">
          {place.name}
        </h3>
        <span
          aria-hidden="true"
          className="text-neutral-400 transition-colors group-hover:text-orange-500 dark:text-neutral-600"
        >
          ↗
        </span>
      </span>
      <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{place.what}</p>
    </a>
  );
}

function MoodSection({ mood, places, city }: { mood: Mood; places: Place[]; city: string }) {
  const withPhoto = places.filter((place) => place.photo);
  const without = places.filter((place) => !place.photo);
  return (
    <section>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-200 pb-2 dark:border-neutral-800">
        <h2 className="font-['Schibsted_Grotesk'] text-2xl font-semibold">
          <span aria-hidden="true">{MOODS[mood].emoji}</span> {MOODS[mood].label}
        </h2>
        <span className={LABEL}>
          {places.length} {places.length === 1 ? 'place' : 'places'}
        </span>
      </div>
      {withPhoto.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {withPhoto.map((place) => (
            <PhotoCard key={place.name} place={place} city={city} />
          ))}
        </div>
      )}
      {without.length > 0 && (
        <div
          className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 ${withPhoto.length ? 'mt-4' : ''}`}
        >
          {without.map((place) => (
            <CompactCard key={place.name} place={place} city={city} />
          ))}
        </div>
      )}
    </section>
  );
}

function GuideBody({ guide }: { guide: Guide }) {
  const [mood, setMood] = useState<Mood | 'all'>('all');
  const [beenOnly, setBeenOnly] = useState(false);

  // Moods in the order they first appear, with how many places each has.
  const moods = useMemo(() => {
    const counts = new Map<Mood, number>();
    for (const place of guide.places) counts.set(place.mood, (counts.get(place.mood) ?? 0) + 1);
    return Array.from(counts.entries());
  }, [guide]);

  const places = guide.places.filter(
    (place) => (mood === 'all' || place.mood === mood) && (!beenOnly || place.visited)
  );
  const visitedCount = guide.places.filter((place) => place.visited).length;
  const sibling = guide.sibling ? guideBySlug(guide.sibling) : undefined;

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col bg-neutral-50 px-4 pb-20 pt-8 font-['JetBrains_Mono'] text-neutral-800 dark:bg-neutral-950 dark:text-neutral-200">
      <header className="w-full">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-neutral-200 pb-3 text-[0.7rem] uppercase tracking-[0.2em] text-neutral-500 dark:border-neutral-800 dark:text-neutral-500">
          <Link href="/journey" className="hover:text-orange-500">
            ← Journeys
          </Link>
          <span>
            City guide <span className="text-orange-500">· {guide.code}</span>
          </span>
        </div>

        <p className="mt-10 text-center text-[0.7rem] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-500">
          Where to go in
        </p>
        <h1 className="mt-3 text-center font-['Schibsted_Grotesk'] text-4xl font-semibold sm:text-5xl">
          {guide.city}
          <span className="text-orange-500">.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {guide.intro}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-xs">
          <Stat value={guide.places.length} label="Places" />
          <Separator />
          <Stat value={`★ ${visitedCount}`} label="Been there" />
          <Separator />
          <Stat value={guide.trip} label="" />
        </div>
      </header>

      <section className="mt-12">
        <p className={`${LABEL} mb-4 text-center`}>What are you in the mood for?</p>
        <div className="flex flex-wrap justify-center gap-2">
          <Chip active={mood === 'all'} onClick={() => setMood('all')}>
            Everything · {guide.places.length}
          </Chip>
          {moods.map(([key, count]) => (
            <Chip key={key} active={mood === key} onClick={() => setMood(key)}>
              {MOODS[key].emoji} {MOODS[key].label} · {count}
            </Chip>
          ))}
        </div>
        <div className="mt-4 flex justify-center">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
            <input
              type="checkbox"
              checked={beenOnly}
              onChange={(event) => setBeenOnly(event.target.checked)}
              className="accent-orange-500"
            />
            Only places I have been to
          </label>
        </div>
      </section>

      <div className="mt-12 flex flex-col gap-14">
        {moods
          .filter(([key]) => mood === 'all' || key === mood)
          .map(([key]) => {
            const inMood = places.filter((place) => place.mood === key);
            return inMood.length ? (
              <MoodSection key={key} mood={key} places={inMood} city={guide.city} />
            ) : null;
          })}
        {places.length === 0 && (
          <p className="text-center text-sm text-neutral-500">Nothing here yet.</p>
        )}
      </div>

      <footer className="mt-16 flex flex-wrap items-center justify-center gap-6 text-[0.7rem] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-500">
        <Link href="/journey" className="hover:text-orange-500">
          ← Back to the board
        </Link>
        {sibling && (
          <Link href={`/journey/${sibling.slug}`} className="hover:text-orange-500">
            {sibling.city} guide →
          </Link>
        )}
      </footer>
    </main>
  );
}

export default function GuidePage({ slug }: Props) {
  const guide = guideBySlug(slug);
  if (!guide) return null;

  return (
    <>
      <CustomHead
        title={`${guide.city} guide - Thomas Chardonnens`}
        description={`Where to eat, drink and wander in ${guide.city}: places I have saved or been to, sorted by mood.`}
      />
      <GuideBody guide={guide} />
    </>
  );
}
