import Link from 'next/link';
import { GUIDES } from '../../lib/guides';
import { JourneyBoards } from '../../lib/journey';

export default function TerminalHeader({ boards }: { boards: JourneyBoards }) {
  const { stats } = boards;

  return (
    <header className="w-full">
      <nav className="text-sm">
        <Link
          href="/"
          className="text-neutral-600 no-underline hover:text-orange-500 hover:no-underline dark:text-neutral-400 dark:hover:text-orange-500"
        >
          ← Portfolio
        </Link>
      </nav>

      <h1 className="mt-12 text-center font-['Schibsted_Grotesk'] text-4xl font-semibold sm:text-5xl">
        Journeys<span className="text-orange-500">.</span>
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        {stats.cities} cities, {stats.countries} countries, {stats.continents} continents — and
        counting.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="text-neutral-500 dark:text-neutral-500">City guides:</span>
        {GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/journey/${guide.slug}`}
            className="rounded-full border border-neutral-300 px-3 py-1 text-neutral-700 no-underline transition-colors hover:border-orange-500 hover:text-orange-500 hover:no-underline dark:border-neutral-700 dark:text-neutral-300"
          >
            {guide.city} →
          </Link>
        ))}
      </div>
    </header>
  );
}
