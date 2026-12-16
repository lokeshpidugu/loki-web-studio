export interface Enquiry {
  fullName: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  details: string;
}

const env = import.meta.env;
const supabaseUrl: string | undefined = env.VITE_SUPABASE_URL;
const supabaseKey: string | undefined = env.VITE_SUPABASE_ANON_KEY;
const endpoint: string | undefined = env.VITE_CONTACT_ENDPOINT;

export const isDeliveryConnected = Boolean((supabaseUrl && supabaseKey) || endpoint);

/** Resolves only when a real service confirms it received the enquiry. */
export async function submitEnquiry(enquiry: Enquiry): Promise<void> {
  let url: string;
  let headers: Record<string, string> = { 'Content-Type': 'application/json', Accept: 'application/json' };
  let body: unknown = enquiry;

  if (supabaseUrl && supabaseKey) {
    url = `${supabaseUrl.replace(/\/$/, '')}/rest/v1/enquiries`;
    headers = { ...headers, apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}`, Prefer: 'return=minimal' };
    const { fullName, ...rest } = enquiry;
    body = { full_name: fullName, ...rest };
  } else if (endpoint) {
    url = endpoint;
  } else {
    throw new Error('No delivery service is connected.');
  }

  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`The service replied with status ${response.status}.`);
}
