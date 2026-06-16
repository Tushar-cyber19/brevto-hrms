# TODO

## Completed
- None

## Planned steps for this task
1. Use `docs/logo.png` as the default site logo + favicon.
   - Update Next.js `metadata.icons` in `src/app/layout.tsx` to reference the logo.
   - Ensure public favicon/links resolve correctly (may add/replace files under `public/`).
2. Make the login page the default landing page for unauthenticated users.
   - Verify current auth gating via `src/middleware.ts` (dashboard/interns/offers/etc only).
   - Add/adjust middleware to redirect unauthenticated users to `/login` for all app routes except `/login` and auth routes.
   - Optionally add route-level protection in layout if needed.
3. Run build/lint/tests as available.

