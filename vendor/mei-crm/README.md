# mei-crm

Sends enquiries from your website to MEI CRM and reads content from it. No dependencies. Works in Node 18+, Next.js and browsers.

```
npm install mei-crm
```

```js
import { createClient } from 'mei-crm';

const crm = createClient({ url: process.env.MEI_CRM_URL, key: process.env.MEI_CRM_KEY });

// A contact form
await crm.sendEnquiry({ name: 'Asha', phone: '98765 43210', message: 'Please call me' });

// The published entries of a list. In Next.js, kept for a minute.
const jobs = await crm.content('jobs', { fallback: [], next: { revalidate: 60 } });
```

- If the connection fails, `sendEnquiry` tries up to three times. The CRM saves the enquiry once.
- If the CRM cannot be reached, `content` gives the last good answer, then your `fallback`.
- Other problems throw a `MeiCrmError` with a `message` you can show and a `status`.
