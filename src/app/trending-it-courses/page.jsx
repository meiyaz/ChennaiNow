import { courses, freeStudy } from '../../data/courses';

export const metadata = { title: 'IT courses worth learning in Chennai' };

function Course({ course }) {
  return (
    <article className="rule grid gap-4 py-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
      <div>
        <h3 className="text-2xl">{course.name}</h3>
        <p className="mt-1">{course.for}</p>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
          {course.links.map(([name, href]) => <a key={href} href={href} className="link font-semibold" target="_blank" rel="noopener noreferrer">{name}</a>)}
        </p>
      </div>
      <div>
        <ol className="list-decimal space-y-1 pl-5 marker:font-bold marker:text-leaf">{course.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        <p className="mt-3"><span className="font-semibold">Build this:</span> {course.build}</p>
      </div>
    </article>
  );
}

export default function CoursesPage() {
  return (
    <div className="wrap py-12">
      <h1>IT courses, in the order to learn them</h1>
      <p className="mt-4 max-w-2xl text-lg">
        You can learn every skill here free from the people who make the tool. Pay for a class only if you need a teacher and a fixed timetable.
      </p>
      {['Beginner', 'Know some coding'].map((level) => (
        <section key={level} className="mt-12">
          <h2 className="mb-4">{level === 'Beginner' ? 'Start here if you are new' : 'If you already know some coding'}</h2>
          {courses.filter((c) => c.level === level).map((c) => <Course key={c.name} course={c} />)}
        </section>
      ))}
      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        <section>
          <h2>Free courses with a certificate</h2>
          {freeStudy.map((s) => (
            <div key={s.name} className="rule mt-4 pt-4">
              <a href={s.href} className="link font-head text-xl font-bold" target="_blank" rel="noopener noreferrer">{s.name}</a>
              <p className="mt-1">{s.about}</p>
            </div>
          ))}
        </section>
        <section className="rounded-lg bg-sea p-6">
          <h2>Before you pay an institute</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5">
            <li>Sit in one full class first, with the teacher who will take yours.</li>
            <li>Ask for the names of students placed in the last six months, and call two of them.</li>
            <li>Nobody can promise a job. Get any “100% placement” claim in writing, with the refund terms.</li>
            <li>Pay in parts, and keep every receipt.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
