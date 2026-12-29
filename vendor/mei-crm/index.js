/** An error from the CRM. `status` is 0 when it could not be reached. */
export class MeiCrmError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'MeiCrmError';
    this.status = status;
  }
}

/**
 * @param {{ url: string, key: string, timeout?: number, tries?: number, fetch?: typeof fetch }} options
 */
export function createClient({ url, key, timeout = 8000, tries = 3, fetch: send = globalThis.fetch }) {
  if (!url || !key) throw new Error('createClient needs the url and the key of your project.');
  const base = `${url.replace(/\/+$/, '')}/api/v1`;
  const lastGood = new Map();

  async function call(path, init) {
    for (let attempt = 1; ; attempt++) {
      let failure;
      try {
        const response = await send(base + path, { ...init, headers: { ...init.headers, 'X-Site-Key': key }, signal: AbortSignal.timeout(timeout) });
        const body = await response.json().catch(() => null);
        if (response.ok && body) return body;
        failure = new MeiCrmError(body?.error ?? `The CRM answered with status ${response.status}.`, response.status);
      } catch (error) {
        failure = new MeiCrmError(`The CRM could not be reached: ${error.message}`, 0);
      }
      // A wrong key or a missing name does not get better by asking again
      const mayPass = failure.status === 0 || failure.status >= 500;
      if (!mayPass || attempt >= tries) throw failure;
      await new Promise((resolve) => setTimeout(resolve, 300 * 3 ** (attempt - 1)));
    }
  }

  return {
    /** Sends an enquiry. Tries again when the connection fails, and the CRM still saves it only once. */
    async sendEnquiry(enquiry) {
      const id = enquiry.id ?? globalThis.crypto.randomUUID();
      const { duplicate } = await call('/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...enquiry, id }),
      });
      return { id, duplicate };
    },

    /**
     * Reads the published entries of a list. When the CRM cannot be reached, gives the last good answer,
     * then the fallback, so that a website keeps working.
     */
    async content(list, { limit, fallback, ...init } = {}) {
      const path = `/content/${encodeURIComponent(list)}${limit ? `?limit=${limit}` : ''}`;
      try {
        const { items } = await call(path, init);
        lastGood.set(path, items);
        return items;
      } catch (error) {
        const temporary = error.status === 0 || error.status >= 500;
        if (temporary && lastGood.has(path)) return lastGood.get(path);
        if (fallback !== undefined) return fallback;
        throw error;
      }
    },
  };
}
