export default function NumberBox({ label, value, onChange, hint, ...rest }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <input type="number" inputMode="decimal" min="0" step="any" className="box" value={value} onChange={(e) => onChange(e.target.value)} {...rest} />
      {hint && <span className="mt-1 block text-sm text-ink/70">{hint}</span>}
    </label>
  );
}
