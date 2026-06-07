# Role-Based Permissions

## ADMIN

### Dashboard

Allowed Actions:

* View Dashboard
* View Analytics
* View Reports

### Internship Management

Allowed Actions:

* Create Intern
* View Intern
* Edit Intern
* Delete Intern
* Search Interns
* Filter Interns
* Export Intern Data

### Offer Management

Allowed Actions:

* Generate Offer Letter
* View Offer Letter
* Edit Offer Letter
* Download Offer Letter
* Email Offer Letter
* Regenerate Offer Letter
* Delete Offer Letter

### Agreement Management

Allowed Actions:

* Generate Agreement
* View Agreement
* Edit Agreement
* Download Agreement
* Email Agreement
* Upload Signed Agreement
* Delete Agreement

### Certificate Management

Allowed Actions:

* Generate Certificate
* View Certificate
* Download Certificate
* Email Certificate
* Revoke Certificate

### Template Management

Allowed Actions:

* Create Template
* Edit Template
* Delete Template
* Activate Template
* Manage Template Versions

### User Management

Allowed Actions:

* Create User
* View Users
* Edit Users
* Disable Users
* Assign Roles

### Company Settings

Allowed Actions:

* Update Company Information
* Upload Logo
* Upload Letterhead
* Upload Signature
* Configure Email Settings

### Audit & Compliance

Allowed Actions:

* View Audit Logs
* Export Audit Logs

---

## HR

### Dashboard

Allowed Actions:

* View Dashboard
* View Analytics

### Internship Management

Allowed Actions:

* Create Intern
* View Intern
* Edit Intern
* Search Interns
* Filter Interns

Not Allowed:

* Delete Intern

### Offer Management

Allowed Actions:

* Generate Offer Letter
* View Offer Letter
* Edit Offer Letter
* Download Offer Letter
* Email Offer Letter
* Regenerate Offer Letter

### Agreement Management

Allowed Actions:

* Generate Agreement
* View Agreement
* Edit Agreement
* Download Agreement
* Email Agreement
* Upload Signed Agreement

### Certificate Management

Allowed Actions:

* Generate Certificate
* View Certificate
* Download Certificate
* Email Certificate

### Templates

Allowed Actions:

* View Templates

Not Allowed:

* Create Template
* Edit Template
* Delete Template

### Company Settings

Not Allowed

### User Management

Not Allowed

### Audit Logs

Allowed Actions:

* View Relevant Activity Logs

---

## MANAGER

### Dashboard

Allowed Actions:

* View Dashboard
* View Assigned Intern Statistics

### Internship Management

Allowed Actions:

* View Assigned Interns
* Search Assigned Interns
* Filter Assigned Interns

Not Allowed:

* Create Intern
* Edit Intern
* Delete Intern

### Offer Management

Allowed Actions:

* View Offer Letters

Not Allowed:

* Generate Offer Letters
* Edit Offer Letters
* Delete Offer Letters

### Agreement Management

Allowed Actions:

* View Agreements

Not Allowed:

* Generate Agreements
* Edit Agreements
* Delete Agreements

### Certificate Management

Allowed Actions:

* Generate Certificate Approval Request
* View Certificates
* Approve Internship Completion

### Templates

Not Allowed

### Settings

Not Allowed

### User Management

Not Allowed

### Audit Logs

Not Allowed

---

# Permission Keys (For Backend RBAC)

## Intern Permissions

* intern.create
* intern.view
* intern.update
* intern.delete
* intern.search
* intern.export

## Offer Permissions

* offer.create
* offer.view
* offer.update
* offer.delete
* offer.send
* offer.download

## Agreement Permissions

* agreement.create
* agreement.view
* agreement.update
* agreement.delete
* agreement.send
* agreement.sign

## Certificate Permissions

* certificate.create
* certificate.view
* certificate.download
* certificate.send
* certificate.revoke

## Template Permissions

* template.create
* template.view
* template.update
* template.delete
* template.activate

## User Permissions

* user.create
* user.view
* user.update
* user.disable
* user.assign_role

## Settings Permissions

* settings.view
* settings.update

## Audit Permissions

* audit.view
* audit.export
