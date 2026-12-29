// MEI CRM keeps contact messages, jobs and franchise openings when its two settings are present.
// Without them the site works as before, with its own admin page.

import { createClient, MeiCrmError } from 'mei-crm';
import { listOrEmpty } from './store';

const url = process.env.MEI_CRM_URL;
const key = process.env.MEI_CRM_KEY;
const crm = url && key ? createClient({ url, key, timeout: 5000, tries: 2 }) : null;

export const crmUrl = crm ? url : null;

export const sendMessage = (data, page) => crm.sendEnquiry({ ...data, page });

// The CRM refused what the visitor typed, so its answer helps them. Any other problem is ours.
export const isTheirs = (error) => error instanceof MeiCrmError && error.status === 400;

async function published(list) {
  if (!crm) return [];
  try {
    return await crm.content(list, { next: { revalidate: 300 } });
  } catch (error) {
    // An empty list is better than an error page
    console.error(error);
    return [];
  }
}

// What the CRM has, then what was posted on the site's own admin page
export async function getJobs() {
  const [items, posted] = await Promise.all([published('jobs'), listOrEmpty('job')]);
  return [
    ...items.map((j) => ({ id: `crm-${j.id}`, data: { title: j.title, company: j.company, area: j.place, pay: j.pay, details: j.details, link: j.apply, closes: j.closes } })),
    ...posted,
  ];
}

export async function getFranchises() {
  const [items, posted] = await Promise.all([published('franchise'), listOrEmpty('franchise')]);
  return [...items.map((f) => ({ id: `crm-${f.id}`, data: f })), ...posted];
}
