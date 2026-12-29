const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function PlaceList({ places, weekday }) {
  return (
    <ul className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
      {places.map((p) => (
        <li key={p.name} className="border-t-4 border-plate pt-3">
          <h3>{p.name}</h3>
          <p className="text-ink/70">{p.area}{p.km ? `, about ${p.km} km from the city` : ''}</p>
          <p className="mt-2">{p.about}</p>
          <p className="mt-2 text-ink/80">{p.tip}</p>
          {p.closed !== undefined && (
            <p className={`mt-2 font-semibold ${p.closed === weekday ? 'text-brick' : 'text-leaf'}`}>
              {p.closed === weekday ? `Shut today (${DAYS[p.closed]})` : `Shut on ${DAYS[p.closed]}s`}
            </p>
          )}
          <p className="mt-2 flex gap-5">
            <a className="link" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name}, ${p.km ? 'Tamil Nadu' : 'Chennai'}`)}`}>
              Map<span className="sr-only"> of {p.name}</span>
            </a>
            {p.link && <a className="link" target="_blank" rel="noopener noreferrer" href={p.link}>Official site</a>}
          </p>
        </li>
      ))}
    </ul>
  );
}
