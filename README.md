# ChennaiNow

Gold and silver rates, places, jobs, IT courses and a franchise guide for Chennai. Built with Next.js and Tailwind CSS.

Live: https://chennai-now.vercel.app

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Rates work without any key.

## Admin page

`/admin` posts today's shop rate, jobs and franchise openings, and shows contact messages.

1. Copy `.env.example` to `.env.local` and set `ADMIN_PASSWORD`.
2. On your own computer, items are saved in `.data/items.json`.
3. On Vercel, make a free Supabase project, run `supabase.sql` in its SQL editor, then add `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` and `ADMIN_PASSWORD` under Settings > Environment Variables and redeploy.

Keep the service key on the server only. Never start its name with `NEXT_PUBLIC_`.

## MEI CRM

The site can use MEI CRM for contact messages, jobs and franchise openings.

1. In the CRM, add a project for the site, and the lists **Jobs** and **Franchise** under Content.
2. Set `MEI_CRM_URL` to the address of the CRM and `MEI_CRM_KEY` to the site key of the project.

Without these settings the admin page of the site does the same work. The package in `vendor/mei-crm` is a copy of the npm package, until it is published.

## Where the rates come from

- World price: [xaus.com](https://xaus.com/api)
- Dollar rate for past days: [Frankfurter](https://frankfurter.dev)
- Import duty: `IMPORT_DUTY` in `src/lib/rates.js`. Update it when the government changes the duty.
