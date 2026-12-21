// Is an event held somewhere other than its listing's venue?
//
// Imports often fill location_name with a shortened copy of the venue's own
// name ("Charleton" for "Charleton Farm"), which must NOT replace the venue.
// It only counts as a different place when it shares no meaningful word with
// the venue name — e.g. "Dollar Academy, Dollar" for "RV Golf Schools Junior
// Golf Camps" (a camp provider's week hosted at another school).

const STOP = new Set(["the", "and", "of", "at", "in", "on", "for", "a"]);

function words(s: string): Set<string> {
  return new Set(
    s
      .toLowerCase()
      .replace(/[^a-z0-9 ]+/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !STOP.has(w)),
  );
}

/** The event's own location when it's genuinely elsewhere, else null. */
export function heldElsewhere(locationName: string | null | undefined, venueName: string | null | undefined): string | null {
  const loc = (locationName ?? "").trim();
  if (!loc || !venueName) return null;
  const v = words(venueName);
  for (const w of words(loc)) if (v.has(w)) return null;
  return loc;
}
