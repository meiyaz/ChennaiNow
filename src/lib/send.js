// Calls our own API from a page. Returns the answer, or throws an error whose message can be shown.
export async function send(url, method, body) {
  let res;
  try {
    res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error('Could not reach the server. Check your connection.');
  }
  const answer = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(answer.message || 'Something went wrong. Please try again.');
  return answer;
}
