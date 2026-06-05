# Constraints

## Security Rules

Never expose:

* Service Role Key
* Database Credentials
* Internal Secrets

Service Role Key must only execute on the server.

## Database Rules

No direct SQL queries from frontend.

All access must pass through:

Service Layer

## Authentication Rules

All dashboard routes require authentication.

Protected Areas:

* Dashboard
* Interns
* Offers
* Agreements
* Certificates
* Templates
* Settings

## Styling Rules

Use:

* Tailwind CSS
* ShadCN Components

Do Not Use:

* Bootstrap
* Material UI
* Inline Styling

## Component Rules

Maximum file size:

500 lines

Split large components.

## Performance Rules

Avoid unnecessary client components.

Prefer server components.

## Deployment Rules

Frontend:

Render

Database:

Supabase

## Git Rules

main branch:

Production

dev branch:

Development

Feature branches required for all new features.

## Documentation Rules

Every service must contain:

* Purpose
* Inputs
* Outputs

Every major module must have README documentation.
