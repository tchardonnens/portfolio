import Link from 'next/link';
import { GUIDES } from '../lib/guides';
import { buildBoards, formatRange } from '../lib/journey';

/**
 * "My trips" on the home page: a teaser for /journey with the headline
 * numbers, the latest few trips and the city guides.
 */
export default function TripsSection({ todayISO }: { todayISO: string }) {
  const { stats, arrivalsByYear } = buildBoards(todayISO);
  const latest = arrivalsByYear.flatMap((group) => group.trips).slice(0, 3);

  return (
    <Link
      href="/journey"
      className="group mx-auto block max-w-3xl rounded-2xl border-2 border-neutral-200 p-8 no-underline transition-colors duration-200 hover:border-orange-500 hover:no-underline dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-orange-500"
    >
      <p className="text-center text-sm text-neutral-700 dark:text-neutral-300">
        <b className="font-semibold text-neutral-900 dark:text-neutral-100">{stats.cities}</b>{' '}
        cities ·{' '}
        <b className="font-semibold text-neutral-900 dark:text-neutral-100">{stats.countries}</b>{' '}
        countries ·{' '}
        <b className="font-semibold text-neutral-900 dark:text-neutral-100">{stats.continents}</b>{' '}
        continents
      </p>

      <ul className="mt-6 divide-y divide-neutral-200 text-sm dark:divide-zinc-800">
        {latest.map((trip) => (
          <li key={trip.id} className="flex items-baseline justify-between gap-4 py-2.5">
            <span className="font-['Schibsted_Grotesk'] font-semibold text-neutral-900 dark:text-neutral-100">
              {trip.city}
              {trip.country !== trip.city && (
                <span className="ml-2 font-['JetBrains_Mono'] text-xs font-normal text-neutral-500">
                  {trip.country}
                </span>
              )}
            </span>
            <span className="shrink-0 text-xs text-neutral-500 dark:text-neutral-400">
              {formatRange(trip)}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="text-neutral-500 dark:text-neutral-400">
          City guides: {GUIDES.map((guide) => guide.city).join(', ')}
        </span>
        <span className="font-semibold text-neutral-700 transition-colors group-hover:text-orange-500 dark:text-neutral-300">
          See all my trips →
        </span>
      </div>
    </Link>
  );
}
