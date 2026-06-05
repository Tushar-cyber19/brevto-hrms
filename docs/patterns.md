# Patterns Library

## Component Pattern

Every component must:

* Use TypeScript
* Export default only when appropriate
* Use named interfaces

Example:

interface ButtonProps {
label: string;
}

export function Button(props: ButtonProps) {}

## Page Pattern

Every page:

* Server Component by default
* Client Component only when required

## Service Pattern

All database operations must live inside services.

Bad:

Page → Database

Good:

Page → Service → Database

## Form Pattern

Use:

* React Hook Form
* Zod

Mandatory.

## API Pattern

Response Format:

{
success: true,
data: {}
}

Error Format:

{
success: false,
error: "message"
}

## Naming Pattern

Components:

PascalCase

Files:

kebab-case

Variables:

camelCase

Constants:

UPPER_CASE

## Styling Pattern

Use:

* Tailwind
* ShadCN

Avoid custom CSS unless necessary.
