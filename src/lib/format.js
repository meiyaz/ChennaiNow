const zone = { timeZone: 'Asia/Kolkata' };

export const rupees = (n, digits = 0) =>
  '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: digits, maximumFractionDigits: digits });

export const today = () => new Date().toLocaleDateString('en-CA', zone); // YYYY-MM-DD in Chennai

export const niceDate = (date) =>
  new Date(date.length === 10 ? date + 'T12:00:00+05:30' : date).toLocaleDateString('en-IN', { ...zone, day: 'numeric', month: 'short', year: 'numeric' });

export const shortDate = (date) =>
  new Date(date + 'T12:00:00+05:30').toLocaleDateString('en-IN', { ...zone, day: 'numeric', month: 'short' });

export const niceTime = (date) =>
  new Date(date).toLocaleString('en-IN', { ...zone, day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
