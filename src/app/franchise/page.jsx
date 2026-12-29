import BreakEven from '../../components/BreakEven';
import { listOrEmpty } from '../../lib/store';
import { licences, questions, steps } from '../../data/franchise';

export const metadata = { title: 'Starting a franchise in Chennai' };
export const revalidate = 300;

export default async function FranchisePage() {
  const openings = await listOrEmpty('franchise');
  return (
    <div className="wrap py-12">
      <h1>Starting a franchise in Chennai</h1>
      <p className="mt-4 max-w-2xl text-lg">What to check, which licences you need, and how long it may take to get your money back.</p>

      {openings.length > 0 && (
        <section className="mt-10">
          <h2>Openings sent to us</h2>
          <p className="mt-2 text-ink/80">We have not checked these. Use the questions on this page before you pay anyone.</p>
          <ul className="mt-4">
            {openings.map(({ id, data: f }) => (
              <li key={id} className="rule grid gap-2 py-5 md:grid-cols-[1fr_auto] md:gap-8">
                <div>
                  <h3>{f.title}</h3>
                  <p className="text-ink/70">{f.type}. Investment: {f.cost}</p>
                  <p className="mt-2 whitespace-pre-line break-words">{f.details}</p>
                </div>
                <p><a href={f.link} className="button" target="_blank" rel="noopener noreferrer nofollow">Enquire</a></p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12">
        <h2>Six steps, in order</h2>
        <ol className="mt-4 grid gap-x-12 md:grid-cols-2">
          {steps.map(([title, text], i) => (
            <li key={title} className="rule flex gap-4 py-5">
              <span aria-hidden="true" className="font-head text-3xl font-extrabold leading-none text-leaf">{i + 1}</span>
              <div><h3>{title}</h3><p className="mt-1">{text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <BreakEven />

      <div className="mt-14 grid gap-12 lg:grid-cols-2">
        <section>
          <h2>Licences</h2>
          <p className="mt-2 text-ink/80">Limits and fees change. The official sites have the current ones.</p>
          <ul className="mt-4">
            {licences.map(([name, about, href]) => (
              <li key={name} className="rule py-3"><a href={href} className="link font-semibold" target="_blank" rel="noopener noreferrer">{name}</a><p>{about}</p></li>
            ))}
          </ul>
        </section>
        <section className="self-start rounded-lg bg-sea p-6">
          <h2>Ask the brand this</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5">{questions.map((q) => <li key={q}>{q}</li>)}</ul>
        </section>
      </div>
    </div>
  );
}
