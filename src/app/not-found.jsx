import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1>This page does not exist</h1>
      <p className="mt-4 text-lg">The address may be old or mistyped.</p>
      <Link href="/" className="button mt-6">Go to the home page</Link>
    </div>
  );
}
