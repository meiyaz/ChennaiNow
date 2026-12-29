import AdminLogin from '../../components/AdminLogin';
import AdminPanel from '../../components/AdminPanel';
import { adminReady, isAdmin } from '../../lib/auth';
import { crmUrl } from '../../lib/crm';
import { canSave, list } from '../../lib/store';
import { today } from '../../lib/format';

export const metadata = { title: 'Admin', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const inside = await isAdmin();
  let items = null;
  let problem = '';
  if (inside && canSave) {
    try {
      const kinds = ['message', 'rate', 'job', 'franchise'];
      const lists = await Promise.all(kinds.map((kind) => list(kind, { fresh: true })));
      items = Object.fromEntries(kinds.map((kind, i) => [kind, lists[i]]));
    } catch (error) {
      console.error(error);
      problem = 'Could not read the saved items. Check the Supabase settings and that supabase.sql was run.';
    }
  }

  return (
    <div className="wrap max-w-4xl py-12">
      <h1>Admin</h1>
      {!adminReady() && <p className="mt-4">Set <code>ADMIN_PASSWORD</code> (10 characters or more) to open this page. The README has the steps.</p>}
      {adminReady() && !inside && <AdminLogin />}
      {inside && crmUrl && <p className="mt-4">New messages go to <a className="link font-semibold" href={crmUrl}>MEI CRM</a>. You can post jobs and franchise openings there too.</p>}
      {inside && !canSave && !crmUrl && <p className="mt-4">You are logged in, but there is nowhere to save. Add the two Supabase settings from the README.</p>}
      {problem && <p className="mt-4 font-semibold text-brick">{problem}</p>}
      {items && <AdminPanel items={items} day={today()} />}
    </div>
  );
}
