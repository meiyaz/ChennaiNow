export interface ClientOptions {
  /** The address of your MEI CRM, for example https://crm.example.com */
  url: string;
  /** The site key of the project. It is not a secret. */
  key: string;
  /** Milliseconds to wait for an answer. Default 8000. */
  timeout?: number;
  /** How often to try when the CRM cannot be reached. Default 3. */
  tries?: number;
  fetch?: typeof fetch;
}

export interface Enquiry {
  name: string;
  /** An email address or a phone number is needed. */
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  /** The page the visitor was on. */
  page?: string;
  /** Anything else from your form. */
  extra?: Record<string, string | number | boolean | null | undefined>;
  /** Give your own id to be sure that the same form is saved once, even after a reload. */
  id?: string;
}

export interface ContentOptions<T> extends Omit<RequestInit, 'method' | 'body' | 'signal'> {
  limit?: number;
  /** Returned when the CRM cannot be reached and nothing was read before. */
  fallback?: T[];
  /** For Next.js, for example { revalidate: 60 } */
  next?: { revalidate?: number | false; tags?: string[] };
}

export type Item = { id: number; updatedAt: string } & Record<string, unknown>;

export interface MeiCrmClient {
  sendEnquiry(enquiry: Enquiry): Promise<{ id: string; duplicate: boolean }>;
  content<T = Item>(list: string, options?: ContentOptions<T>): Promise<T[]>;
}

export function createClient(options: ClientOptions): MeiCrmClient;

export class MeiCrmError extends Error {
  readonly status: number;
}
