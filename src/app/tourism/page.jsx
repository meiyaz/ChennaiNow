import PlaceFinder from '../../components/PlaceFinder';
import { places } from '../../data/places';
import { today } from '../../lib/format';

export const metadata = { title: 'Places to visit in and around Chennai' };
export const revalidate = 300;

export default function TourismPage() {
  const weekday = new Date(today() + 'T00:00:00Z').getUTCDay();
  return (
    <div className="wrap py-12">
      <h1>Places in and around Chennai</h1>
      <p className="mt-4 max-w-2xl text-lg">
        December to February is the easiest time to walk around. It rains hard from October to December, and May is very hot.
        Timings change on festival days, so check before a long trip.
      </p>
      <PlaceFinder places={places} weekday={weekday} />
      <section className="mt-14 rounded-lg bg-sea p-6">
        <h2>Getting around</h2>
        <p className="mt-2 max-w-3xl">
          The metro joins the airport, Egmore, Central and the high court. Local trains cover the rest: the Beach to Tambaram and Chengalpattu line
          goes near the zoo, and the MRTS runs down to Mylapore and Thiruvanmiyur. For buses, look at the{' '}
          <a className="link" href="https://mtcbus.tn.gov.in/" target="_blank" rel="noopener noreferrer">MTC site</a>. The{' '}
          <a className="link" href="https://www.tamilnadutourism.tn.gov.in/" target="_blank" rel="noopener noreferrer">Tamil Nadu Tourism site</a> has guided day tours.
        </p>
      </section>
    </div>
  );
}
