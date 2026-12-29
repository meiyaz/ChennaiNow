'use client';

import { useState } from 'react';
import PlaceList from './PlaceList';

export default function PlaceFinder({ places, weekday }) {
  const [type, setType] = useState('All');
  const [openOnly, setOpenOnly] = useState(false);
  const types = ['All', ...new Set(places.map((p) => p.type))];
  const shown = places.filter((p) => (type === 'All' || p.type === type) && (!openOnly || p.closed !== weekday));

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Type of place">
        {types.map((t) => (
          <button key={t} onClick={() => setType(t)} aria-pressed={t === type} className={`rounded border-2 px-3 py-1 font-semibold ${t === type ? 'border-ink bg-plate' : 'border-ink/20 hover:border-ink'}`}>
            {t}
          </button>
        ))}
        <label className="ml-1 flex items-center gap-2">
          <input type="checkbox" className="h-5 w-5 accent-leaf" checked={openOnly} onChange={(e) => setOpenOnly(e.target.checked)} />
          Hide places shut today
        </label>
      </div>
      {shown.length ? <PlaceList places={shown} weekday={weekday} /> : <p className="mt-8">Nothing here is open today. Untick the box to see them all.</p>}
    </>
  );
}
