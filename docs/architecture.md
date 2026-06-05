# Architecture

## High Level Architecture

Frontend (Next.js)

↓

API Layer

↓

Service Layer

↓

Supabase Database

↓

Storage

## Folder Structure

src/

app/
components/
services/
lib/
hooks/
types/
templates/
constants/

## Services

### Intern Service

Responsibilities:

* CRUD Operations
* Search
* Filtering

### Offer Service

Responsibilities:

* Generation
* Storage
* Versioning

### Agreement Service

Responsibilities:

* Generation
* Signature Tracking

### Certificate Service

Responsibilities:

* Generation
* Verification

## Database Relationships

users

↳ interns.manager_id

↳ offers.generated_by

↳ agreements.generated_by

↳ certificates.issued_by

departments

↳ interns.department_id

interns

↳ offers

↳ agreements

↳ certificates

↳ email_logs

## Storage Architecture

company-assets/

offer-letters/

agreements/

certificates/

## Security Layers

Authentication

↓

Authorization

↓

Database Policies

↓

Storage Policies
