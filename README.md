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

## Where the rates come from

- World price: [xaus.com](https://xaus.com/api)
- Dollar rate for past days: [Frankfurter](https://frankfurter.dev)
- Import duty: `IMPORT_DUTY` in `src/lib/rates.js`. Update it when the government changes the duty.
