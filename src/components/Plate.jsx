// The site name, drawn like the yellow number plate on a Chennai auto
export default function Plate() {
  return (
    <span className="inline-flex items-center gap-2 rounded-md border-2 border-ink bg-plate px-2.5 py-1 font-head text-lg font-extrabold leading-none tracking-wide text-ink">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink" />
      CHENNAI NOW
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink" />
    </span>
  );
}
