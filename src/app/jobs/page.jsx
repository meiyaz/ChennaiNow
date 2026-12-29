import { getJobs } from '../../lib/crm';
import { niceDate, today } from '../../lib/format';
import { areas, portals, warnings } from '../../data/jobs';

export const metadata = { title: 'Jobs in Chennai' };
export const revalidate = 300;

export default async function JobsPage() {
  const jobs = (await getJobs()).filter(({ data }) => !data.closes || data.closes >= today());
  return (
    <div className="wrap py-12">
      <h1>Jobs in Chennai</h1>
      <p className="mt-4 max-w-2xl text-lg">Openings sent to us, the official sites to search, and how to avoid a fake offer.</p>

      <section className="mt-10">
        <h2>Openings</h2>
        {jobs.length === 0 && <p className="mt-3">Nothing is posted right now. The sites below have thousands of jobs.</p>}
        <ul className="mt-2">
          {jobs.map(({ id, data: job }) => (
            <li key={id} className="rule grid gap-2 py-5 md:grid-cols-[1fr_auto] md:gap-8">
              <div>
                <h3>{job.title}</h3>
                <p className="text-ink/70">{[job.company, job.area].filter(Boolean).join(', ')}{job.pay ? `. Pay: ${job.pay}` : ''}</p>
                <p className="mt-2 whitespace-pre-line break-words">{job.details}</p>
              </div>
              <p className="md:text-right">
                {job.link && <a href={job.link} className="button" target="_blank" rel="noopener noreferrer nofollow">Apply</a>}
                {job.closes && <span className="mt-2 block text-ink/70">Closes {niceDate(job.closes)}</span>}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2>Official job sites</h2>
        <ul className="mt-4 grid gap-x-12 md:grid-cols-2">
          {portals.map((p) => (
            <li key={p.name} className="rule py-4">
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="link font-head text-xl font-bold">{p.name}</a>
              <p className="mt-1">{p.about}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <section>
          <h2>Who hires where</h2>
          <dl className="mt-4">
            {areas.map(([area, work]) => (
              <div key={area} className="rule py-3"><dt className="font-semibold">{area}</dt><dd className="text-ink/80">{work}</dd></div>
            ))}
          </dl>
        </section>
        <section className="rounded-lg border-2 border-brick p-6">
          <h2 className="text-brick">Is the offer real?</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5">{warnings.map((w) => <li key={w}>{w}</li>)}</ul>
        </section>
      </div>
    </div>
  );
}
