// Operator (super-admin) access: email allowlist, defaulting to the repo owner.
// Overridable via ADMIN_EMAILS (comma-separated). This is an operator scope,
// intentionally independent of tenant roles like OWNER.
const DEFAULT_ADMIN_EMAIL = 'mehuljhabak10@gmail.com';

export function isSuperAdmin(email: string | null | undefined): boolean {
  if (!email) return false;
  const allow = (process.env.ADMIN_EMAILS || DEFAULT_ADMIN_EMAIL)
    .split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  return allow.includes(email.toLowerCase());
}
