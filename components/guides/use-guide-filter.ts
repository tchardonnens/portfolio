import { useMemo, useState } from 'react';
import { Guide, Mood, Place } from '../../lib/guides';

/** Mood + "been there" filtering shared by every city guide. */
export function useGuideFilter(guide: Guide) {
  const [mood, setMood] = useState<Mood | 'all'>('all');
  const [beenOnly, setBeenOnly] = useState(false);

  // Moods in the order they first appear, with how many places each has.
  const moods = useMemo(() => {
    const counts = new Map<Mood, number>();
    for (const place of guide.places) counts.set(place.mood, (counts.get(place.mood) ?? 0) + 1);
    return Array.from(counts.entries());
  }, [guide]);

  const visible = guide.places.filter(
    (place) => (mood === 'all' || place.mood === mood) && (!beenOnly || place.visited)
  );

  // Sections to render: each mood with its visible places, photos first.
  const sections = moods
    .map(([key]) => {
      const places = visible.filter((place) => place.mood === key);
      const byPhoto = (a: Place, b: Place) => Number(!!b.photo) - Number(!!a.photo);
      return { mood: key, places: [...places].sort(byPhoto) };
    })
    .filter((section) => section.places.length > 0);

  return {
    mood,
    setMood,
    beenOnly,
    setBeenOnly,
    moods,
    sections,
    visitedCount: guide.places.filter((place) => place.visited).length,
  };
}
