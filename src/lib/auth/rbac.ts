import type { AppUserRole } from "./user";

export type PermissionKey =
  | `intern.${string}`
  | `offer.${string}`
  | `agreement.${string}`
  | `certificate.${string}`
  | `template.${string}`
  | `user.${string}`
  | `settings.${string}`
  | `audit.${string}`;

const roleToPermissions: Record<AppUserRole, Set<PermissionKey>> = {
  admin: new Set([
    // intern
    "intern.create",
    "intern.view",
    "intern.update",
    "intern.delete",
    "intern.search",
    "intern.export",
    // offer
    "offer.create",
    "offer.view",
    "offer.update",
    "offer.delete",
    "offer.send",
    "offer.download",
    // agreement
    "agreement.create",
    "agreement.view",
    "agreement.update",
    "agreement.delete",
    "agreement.send",
    "agreement.sign",
    // certificate
    "certificate.create",
    "certificate.view",
    "certificate.download",
    "certificate.send",
    "certificate.revoke",
    // template
    "template.create",
    "template.view",
    "template.update",
    "template.delete",
    "template.activate",
    // user
    "user.create",
    "user.view",
    "user.update",
    "user.disable",
    "user.assign_role",
    // settings
    "settings.view",
    "settings.update",
    // audit
    "audit.view",
    "audit.export",
  ]),

  hr: new Set([
    "intern.create",
    "intern.view",
    "intern.update",
    "intern.search",
    // offers
    "offer.create",
    "offer.view",
    "offer.update",
    "offer.download",
    "offer.send",
    // agreements
    "agreement.create",
    "agreement.view",
    "agreement.update",
    "agreement.send",
    "agreement.sign",
    // certificates
    "certificate.create",
    "certificate.view",
    "certificate.download",
    "certificate.send",
    // templates (view only)
    "template.view",
    // audit
    "audit.view",
  ]),

  manager: new Set([
    // dashboard/intern assigned actions -> map to view/search/filter
    "intern.view",
    "intern.search",
    // offers view only
    "offer.view",
    // agreements view only
    "agreement.view",
    // certificates approval request + view.
    // permission key mapping: keep closest; your backend can map request to certificate.view or custom key.
    "certificate.view",
    // templates/settings/user/audit not allowed by docs
  ]),
};

export function hasPermission(role: AppUserRole | null, perm: PermissionKey) {
  if (!role) return false;
  return roleToPermissions[role]?.has(perm) ?? false;
}

