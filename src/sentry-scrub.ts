// Strips customer data (phone, name, email, payment, tokens) before anything leaves the server or browser.
const SENSITIVE = /(phone|mobile|name|email|address|upi|utr|card|cvv|payment|razorpay|password|passwd|token|secret|cookie|authorization|otp|gstin)/i;
const PHONE = /\+?\d[\d\s-]{8,}\d/g;
const EMAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/g;

function scrub(value: any, depth = 0): any {
  if (depth > 6 || value == null) return value;
  if (typeof value === 'string') return value.replace(EMAIL, '[email]').replace(PHONE, '[number]');
  if (Array.isArray(value)) return value.map((v) => scrub(v, depth + 1));
  if (typeof value === 'object') {
    const out: any = {};
    for (const k of Object.keys(value)) out[k] = SENSITIVE.test(k) ? '[redacted]' : scrub(value[k], depth + 1);
    return out;
  }
  return value;
}

export function scrubEvent(event: any) {
  delete event.user;
  if (event.request) {
    delete event.request.cookies;
    delete event.request.headers;
    delete event.request.data;
    delete event.request.query_string;
  }
  if (event.extra) event.extra = scrub(event.extra);
  if (event.contexts) event.contexts = scrub(event.contexts);
  if (event.tags) event.tags = scrub(event.tags);
  if (event.breadcrumbs) event.breadcrumbs = event.breadcrumbs.map((b: any) => ({ ...b, message: scrub(b.message), data: scrub(b.data) }));
  if (event.message) event.message = scrub(event.message);
  if (event.exception?.values) {
    for (const ex of event.exception.values) ex.value = scrub(ex.value);
  }
  return event;
}
