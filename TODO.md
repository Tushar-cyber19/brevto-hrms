# TODO

## Fix Next.js production build + login
- [x] Identify build failure source: `useSearchParams()` in `src/app/(auth)/update-password/page.tsx`.
- [ ] Update `/update-password` page to avoid prerender failure (wrap search params usage in Suspense or split into a child component).
- [ ] Correct Supabase reset-password handling if needed (use reset-password flow link `/update-password` + correct token handling).
- [ ] Re-run `npm run build` to ensure production build passes.
- [ ] Re-test login + reset-password links.

