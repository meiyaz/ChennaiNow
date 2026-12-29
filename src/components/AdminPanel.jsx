'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FORMS } from '../lib/forms';
import { send } from '../lib/send';
import { niceDate, niceTime, rupees } from '../lib/format';

const summary = {
  rate: (d) => [`${niceDate(d.date)}: 22K ${rupees(d.gold22)}, 24K ${rupees(d.gold24)}, silver ${rupees(d.silver, 2)}`, `From ${d.source}`],
  job: (d) => [`${d.title}, ${d.company}`, `Closes ${niceDate(d.closes)}`],
  franchise: (d) => [d.title, `${d.type}, ${d.cost}`],
};

function Field({ field, defaultValue }) {
  const props = { name: field.name, className: 'box', required: field.required, maxLength: field.max, defaultValue };
  return (
    <label className={`block ${field.type === 'textarea' ? 'sm:col-span-2' : ''}`}>
      <span className="label">{field.label}{field.required ? '' : ' (optional)'}</span>
      {field.type === 'textarea'
        ? <textarea rows={4} {...props} />
        : <input type={['date', 'number'].includes(field.type) ? field.type : 'text'} step={field.type === 'number' ? '0.01' : undefined} {...props} />}
    </label>
  );
}

export default function AdminPanel({ items, day }) {
  const router = useRouter();
  const [note, setNote] = useState({});

  async function run(kind, work, done) {
    setNote({ kind, text: 'Saving...' });
    try {
      await work();
      setNote({ kind, text: done });
      router.refresh();
    } catch (error) {
      setNote({ kind, text: error.message, bad: true });
    }
  }

  const post = (kind) => (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    run(kind, async () => {
      await send('/api/admin/items', 'POST', { kind, data: Object.fromEntries(new FormData(form)) });
      form.reset();
    }, 'Posted.');
  };
  const drop = (kind, id) => window.confirm('Delete this?') && run(kind, () => send(`/api/admin/items?kind=${kind}&id=${id}`, 'DELETE'), 'Deleted.');
  const Note = ({ kind }) => <p role="status" className={`mt-3 font-semibold ${note.bad ? 'text-brick' : 'text-leaf'}`}>{note.kind === kind ? note.text : ''}</p>;

  return (
    <>
      <button className="link" onClick={() => run('', () => send('/api/admin/login', 'DELETE'), '')}>Log out</button>

      <section className="mt-10">
        <h2>Messages ({items.message.length})</h2>
        {items.message.length === 0 && <p className="mt-2">No messages yet.</p>}
        <ul className="mt-2">
          {items.message.map(({ id, data, created_at }) => (
            <li key={id} className="rule py-4">
              <p className="font-semibold">{data.name}, <a className="link" href={`mailto:${data.email}`}>{data.email}</a></p>
              <p className="text-sm text-ink/70">{niceTime(created_at)}</p>
              <p className="mt-2 whitespace-pre-line break-words">{data.message}</p>
              <button className="mt-2 font-semibold text-brick underline" onClick={() => drop('message', id)}>Delete</button>
            </li>
          ))}
        </ul>
        <Note kind="message" />
      </section>

      {Object.entries(FORMS).map(([kind, form]) => (
        <section key={kind} className="mt-14">
          <h2>{form.title}</h2>
          <p className="mt-1 text-ink/80">{form.help}</p>
          <form onSubmit={post(kind)} className="mt-5 grid gap-5 rounded-lg bg-sea p-5 sm:grid-cols-2">
            {form.fields.map((field) => <Field key={field.name} field={field} defaultValue={kind === 'rate' && field.name === 'date' ? day : undefined} />)}
            <div className="sm:col-span-2"><button className="button">Post</button><Note kind={kind} /></div>
          </form>
          <ul className="mt-4">
            {items[kind].map(({ id, data }) => {
              const [title, more] = summary[kind](data);
              return (
                <li key={id} className="rule flex items-start justify-between gap-6 py-3">
                  <div><p className="font-semibold">{title}</p><p className="text-ink/70">{more}</p></div>
                  <button className="font-semibold text-brick underline" onClick={() => drop(kind, id)}>Delete<span className="sr-only"> {title}</span></button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
