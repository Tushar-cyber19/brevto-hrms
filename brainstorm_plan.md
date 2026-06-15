# Brainstorm plan (Employees improvements)

## Information gathered
- `src/app/(dashboard)/employees/page.tsx` renders the Employees list table but currently has no search UI; it fetches all employees with `select('*')` and orders by `created_at`.
- `src/components/employees/employee-form.tsx` is the Add Employee form. It already computes `intern_code` using `generateInternCode(data.role === "Intern" ? "INT" : "EMP")`.
- `src/lib/utils/generateInternCode.ts` generates codes as `${prefix}-${y}${m}${d}-${random}` with default prefix `INT`.
- `src/components/employees/employee-edit-form.tsx` already includes labeled sections and includes `manager_id` and `intern_code` fields (currently as raw inputs).
- `src/lib/validations/employee.ts` contains `manager_id?: string` and `intern_code?: string` as optional strings.

## Plan
1. Employees list search
   - Add a search input above the table (client component approach using `useSearchParams` or local state).
   - Implement filtering either:
     - Server-side: accept `?q=` param and build supabase query with `ilike` on `first_name/last_name/email/role/intern_code`.
     - Or client-side: fetch all employees then filter in JS.
   - Prefer server-side with query param for performance.

2. Rename “intern code” request into “emp code” for permanent, “int code” for temporary/intern
   - Update the label/field naming in UI:
     - In Add Employee and Edit Employee forms: change “Intern Code” label to show appropriate semantics.
     - Ensure the computed prefix respects:
       - Permanent (non-Intern roles): prefix should start with `emp`.
       - Temporary/intern (Intern role): prefix should start with `int`.
   - Code generation:
     - Update `generateInternCode` default/usage to accept `"emp" | "int"` (instead of `INT`/`EMP`).
     - In employee-form.tsx, set prefix to `data.role === "Intern" ? "int" : "emp"`.
     - (Optional) Adjust any other usage if it exists for interns.

3. Add manager field in Role section + labels above ALL fields in Add Employee page
   - `employee-edit-form.tsx` already has a Manager ID field under “Additional Information”.
   - Move or add a `manager_id` input specifically inside the “Role” / “Employment Details” section.
   - For Add Employee page (`employee-form.tsx`): convert current unlabeled inputs to include `<label>` above every field (match styling used in edit form).

4. Update TODO and run typecheck
   - Update `TODO.md` checkboxes when steps are complete.
   - Run `npm run lint` and `npm run typecheck` (or `npm test` if available).

## Dependent files to edit
- `src/app/(dashboard)/employees/page.tsx`
- `src/components/employees/employee-form.tsx`
- `src/components/employees/employee-edit-form.tsx`
- `src/lib/utils/generateInternCode.ts`
- Potentially `src/lib/validations/employee.ts` if new prefixes/labels require changes

## Followup steps
- Run `npm run lint` and `npm run typecheck`.
- Verify UI manually:
  - Add Employee: see labels above inputs, role section includes manager field, intern/emp code prefix correctness.
  - Employees page: search filters results.

