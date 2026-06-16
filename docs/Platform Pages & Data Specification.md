# Platform Pages & Data Specification

# 1. Authentication Module

## Login Page

Route:

/login

Purpose:

Authenticate users.

Data Shown:

* Email
* Password
* Remember Me
* Forgot Password

Actions:

* Login

---

## Forgot Password

Route:

/forgot-password

Data Shown:

* Email

Actions:

* Send Reset Link

---

## Reset Password

Route:

/reset-password

Data Shown:

* New Password
* Confirm Password

Actions:

* Update Password

---

# 2. Dashboard Module

## Dashboard

Route:

/dashboard

Purpose:

Provide operational overview.

Data Shown:

### KPI Cards

* Total Interns
* Active Interns
* Completed Interns
* Pending Offer Letters
* Pending Agreements
* Certificates Issued

### Analytics

* Monthly Intern Intake
* Department Distribution
* Active vs Completed
* Internship Duration Distribution

### Recent Activity

* Latest Intern Created
* Latest Offer Generated
* Latest Agreement Signed
* Latest Certificate Issued

### Quick Actions

* Create Intern
* Generate Offer
* Generate Agreement
* Generate Certificate

---

# 3. Intern Management Module

## Intern List

Route:

/interns

Data Shown:

* Intern Code
* Name
* Email
* Department
* Role
* Start Date
* End Date
* Status

Filters:

* Department
* Status
* Date Range

Search:

* Name
* Email
* Intern Code

Actions:

* View
* Edit
* Delete
* Generate Offer
* Generate Agreement
* Generate Certificate

---

## Create Intern

Route:

/interns/new

Data Shown:

### Personal Information

* First Name
* Last Name
* Email
* Phone

### Academic Information

* College
* University

### Internship Information

* Role
* Department
* Stipend
* Start Date
* End Date
* Reporting Manager

Actions:

* Save
* Cancel

---

## Intern Details

Route:

/interns/[id]

Data Shown:

### Profile Summary

* Intern Code
* Name
* Status
* Department

### Personal Details

### Academic Details

### Internship Details

### Documents

* Offer Letter
* Agreement
* Certificate

### Timeline

* Created
* Offer Sent
* Agreement Sent
* Agreement Signed
* Internship Started
* Internship Completed

### Activity Logs

Actions:

* Edit
* Generate Documents

---

## Edit Intern

Route:

/interns/[id]/edit

Data Shown:

All intern information.

Actions:

* Save Changes

---

# 4. Offer Letter Module

## Offer Letter List

Route:

/offers

Data Shown:

* Offer Number
* Intern Name
* Status
* Generated Date
* Sent Date

Actions:

* Preview
* Download
* Send
* Regenerate

---

## Generate Offer Letter

Route:

/offers/new

Data Shown:

### Template Selection

### Placeholder Form

* Candidate Name
* Position
* Department
* Start Date
* Stipend

Actions:

* Preview
* Generate

---

## Offer Preview

Route:

/offers/[id]

Data Shown:

Full Offer Letter Preview

Actions:

* Edit
* Download PDF
* Email PDF

---

# 5. Agreement Module

## Agreement List

Route:

/agreements

Data Shown:

* Agreement Number
* Intern Name
* Status
* Signed Status
* Generated Date

Actions:

* Preview
* Download
* Send

---

## Generate Agreement

Route:

/agreements/new

Data Shown:

* Intern Selection
* Template Selection

Actions:

* Generate

---

## Agreement Preview

Route:

/agreements/[id]

Data Shown:

Full Agreement

Sections:

* NDA
* Confidentiality
* IP Ownership
* Certificate Clause
* BYOD Clause
* Termination Clause

Actions:

* Edit
* Download
* Email

---

# 6. Certificate Module

## Certificate List

Route:

/certificates

Data Shown:

* Certificate Number
* Intern Name
* Issue Date

Actions:

* View
* Download
* Email

---

## Generate Certificate

Route:

/certificates/new

Data Shown:

* Intern Selection
* Completion Date
* Performance Remarks

Actions:

* Generate

---

## Certificate Preview

Route:

/certificates/[id]

Data Shown:

Certificate Preview

Actions:

* Download
* Email

---

## Public Verification Page

Route:

/verify/[certificateNo]

Data Shown:

* Certificate Number
* Intern Name
* Role
* Duration
* Verification Status

---

# 7. Template Management Module

## Template List

Route:

/templates

Data Shown:

* Template Name
* Type
* Version
* Status

Actions:

* Edit
* Activate
* Duplicate

---

## Offer Template Editor

Route:

/templates/offers

Data Shown:

* HTML Editor
* Placeholder Library

Actions:

* Save
* Preview

---

## Agreement Template Editor

Route:

/templates/agreements

Data Shown:

Agreement Template

Actions:

* Save
* Preview

---

## Email Template Editor

Route:

/templates/emails

Data Shown:

Email Templates

Actions:

* Save
* Preview

---

# 8. Email Management Module

## Email Logs

Route:

/emails

Data Shown:

* Recipient
* Subject
* Type
* Status
* Sent Date

Actions:

* View Details
* Resend

---

# 9. User Management Module

(Admin Only)

## User List

Route:

/users

Data Shown:

* Name
* Email
* Role
* Status

Actions:

* Edit
* Disable

---

## Create User

Route:

/users/new

Data Shown:

* Name
* Email
* Role

Actions:

* Create User

---

# 10. Settings Module

## Company Settings

Route:

/settings/company

Data Shown:

* Company Name
* CIN
* Address
* Phone
* Email
* Website

Actions:

* Save

---

## Branding Settings

Route:

/settings/branding

Data Shown:

* Logo
* Letterhead
* Signature

Actions:

* Upload
* Replace

---

## Email Settings

Route:

/settings/email

Data Shown:

* Resend API Configuration

Actions:

* Save

---

# 11. Audit & Compliance Module

## Audit Logs

Route:

/audit

Data Shown:

* User
* Action
* Entity
* Date
* Previous Value
* New Value

Filters:

* User
* Action
* Date

Actions:

* Export

---

# Sidebar Structure

Dashboard

Intern Management
├── Interns
├── Create Intern

Documents
├── Offers
├── Agreements
├── Certificates

Templates
├── Offer Templates
├── Agreement Templates
├── Email Templates

Administration
├── Users
├── Audit Logs
├── Settings

Logout
