// What the admin can post, and the checks for each field

export const FORMS = {
  rate: {
    title: "Today's shop rate",
    help: 'Rates per gram from a jeweller or the local association. Shown first on the rates page for three days.',
    fields: [
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'gold22', label: '22K gold (₹ per gram)', type: 'number', required: true },
      { name: 'gold24', label: '24K gold (₹ per gram)', type: 'number', required: true },
      { name: 'silver', label: 'Silver (₹ per gram)', type: 'number', required: true },
      { name: 'source', label: 'Where the rate is from', max: 80, required: true },
    ],
  },
  job: {
    title: 'Jobs',
    help: 'Shown on the jobs page until the closing date.',
    fields: [
      { name: 'title', label: 'Job title', max: 100, required: true },
      { name: 'company', label: 'Company', max: 100, required: true },
      { name: 'area', label: 'Area in Chennai', max: 80, required: true },
      { name: 'pay', label: 'Pay', max: 60 },
      { name: 'details', label: 'What the job needs', type: 'textarea', max: 1000, required: true },
      { name: 'link', label: 'Link or email to apply', type: 'link', required: true },
      { name: 'closes', label: 'Closing date', type: 'date', required: true },
    ],
  },
  franchise: {
    title: 'Franchise openings',
    help: 'Shown on the franchise page until you delete them.',
    fields: [
      { name: 'title', label: 'Brand', max: 100, required: true },
      { name: 'type', label: 'Type of business', max: 80, required: true },
      { name: 'cost', label: 'Investment needed', max: 60, required: true },
      { name: 'details', label: 'Details', type: 'textarea', max: 1000, required: true },
      { name: 'link', label: 'Link or email to enquire', type: 'link', required: true },
    ],
  },
};

const isEmail = (text) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);

// A web page becomes a safe https link and an email becomes a mail link. Anything else is refused.
export function toLink(text) {
  if (isEmail(text)) return `mailto:${text}`;
  try {
    const link = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
    return link.hostname.includes('.') ? link.href : null;
  } catch {
    return null;
  }
}

// Returns { data } when everything is fine, or { message } to show
export function check(kind, input) {
  const form = Object.hasOwn(FORMS, kind) ? FORMS[kind] : null;
  if (!form) return { message: 'Unknown form.' };
  const data = {};
  for (const { name, label, type, max = 200, required } of form.fields) {
    const value = String(input?.[name] ?? '').trim();
    if (!value) {
      if (required) return { message: `Fill in "${label}".` };
      continue;
    }
    if (value.length > max) return { message: `"${label}" is too long.` };
    if (type === 'number' && !(Number(value) > 0 && Number(value) < 1e6)) return { message: `"${label}" must be a price.` };
    if (type === 'date' && !/^\d{4}-\d{2}-\d{2}$/.test(value)) return { message: `"${label}" must be a date.` };
    if (type === 'link' && !toLink(value)) return { message: `"${label}" must be a web address or an email.` };
    data[name] = type === 'number' ? Number(value) : type === 'link' ? toLink(value) : value;
  }
  return { data };
}

export function checkMessage(input) {
  const get = (name) => String(input?.[name] ?? '').trim();
  const data = { name: get('name'), email: get('email'), message: get('message') };
  if (!data.name || data.name.length > 100) return { message: 'Enter your name.' };
  if (!isEmail(data.email) || data.email.length > 190) return { message: 'Enter a valid email, so we can reply.' };
  if (data.message.length < 10) return { message: 'Write a little more in the message.' };
  if (data.message.length > 2000) return { message: 'Keep the message under 2,000 characters.' };
  return { data };
}
