// Slows down repeated requests from one address. Each server keeps its own count, so it is a speed bump, not a wall.

const seen = new Map();

export function tooMany(request, name, max, minutes) {
  const ip = (request.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();
  const key = `${name}:${ip}`;
  const now = Date.now();
  const recent = (seen.get(key) || []).filter((t) => now - t < minutes * 60 * 1000);
  recent.push(now);
  seen.set(key, recent);
  if (seen.size > 5000) seen.delete(seen.keys().next().value);
  return recent.length > max;
}
