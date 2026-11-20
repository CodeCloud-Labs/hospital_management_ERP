# HOSPITAL MANAGEMENT ERP — CLIENT SHOWCASE UI PROTOTYPE

Create a **premium, modern, highly polished Hospital Management ERP UI prototype** for a client presentation.

## IMPORTANT

This is ONLY a **frontend UI/UX prototype for showcase/demo purposes**.

Do NOT build:

* Backend
* Real database
* Real authentication
* APIs
* Payment gateway
* SMS
* Email integration
* Real hospital integrations
* Real medical data processing

Instead, use **realistic dummy data and frontend state** to make the prototype feel functional.

The goal is:

> Make the client feel that they are looking at a real, professionally designed Hospital Management ERP product.

---

# 1. DESIGN STYLE

Create a premium **healthcare SaaS / enterprise ERP design**.

Design inspiration:

* Modern SaaS dashboards
* Linear
* Stripe
* Apple
* Modern hospital management software

The UI should feel:

* Premium
* Clean
* Professional
* Trustworthy
* Modern
* Minimal
* Enterprise-grade
* Easy to understand

Avoid making it look like a generic Bootstrap admin template.

### Visual Style

Use:

* Clean white/light-gray backgrounds
* Professional healthcare accent color
* Soft borders
* Subtle shadows
* Rounded cards
* Modern typography
* High-quality icons
* Beautiful charts
* Clear status badges
* Excellent spacing
* Strong visual hierarchy

Support:

* Light mode
* Dark mode

Light mode should be the default.

---

# 2. APPLICATION SHELL

Create a complete ERP shell.

Desktop:

```text
┌───────────────────────────────────────────────────────────┐
│ Logo   Search...                  🔔   Theme   User       │
├──────────────┬────────────────────────────────────────────┤
│              │                                            │
│ Dashboard    │                                            │
│ Patients     │              MAIN CONTENT                  │
│ Appointments │                                            │
│ Doctors      │                                            │
│ OPD          │                                            │
│ IPD          │                                            │
│ Emergency    │                                            │
│ Laboratory   │                                            │
│ Pharmacy     │                                            │
│ Billing      │                                            │
│ Staff        │                                            │
│ Nursing      │                                            │
│ Inventory    │                                            │
│ Reports      │                                            │
│ Settings     │                                            │
│              │                                            │
└──────────────┴────────────────────────────────────────────┘
```

Create:

* Collapsible sidebar
* Top navbar
* Breadcrumb
* Global search
* Notification button
* Theme switch
* User menu
* Responsive mobile navigation

---

# 3. SIDEBAR

Create a beautiful professional sidebar.

Sections:

### MAIN

* Dashboard

### PATIENT CARE

* Patients
* Appointments
* OPD
* IPD / Admissions
* Emergency

### CLINICAL

* Doctors
* Nursing
* Prescriptions

### OPERATIONS

* Laboratory
* Pharmacy
* Inventory
* Beds & Wards

### FINANCE

* Billing & Payments

### ADMINISTRATION

* Staff
* Reports
* Notifications
* Users & Roles
* Activity Logs
* Settings

Sidebar must:

* Collapse/expand
* Highlight active page
* Show icons
* Support nested navigation
* Show notification badges

---

# 4. DASHBOARD

Make the dashboard the **most impressive page**.

Top heading:

```text
Good Morning, Admin

Here's what's happening at your hospital today.
```

Quick action buttons:

```text
+ Register Patient
+ Book Appointment
+ New Admission
+ Create Invoice
```

---

## KPI CARDS

Create 8 beautiful cards:

```text
Total Patients
12,845
+8.4%

Today's Appointments
128
34 completed

Today's Admissions
24
18 active

Available Beds
47
72% occupancy

Doctors On Duty
18
3 departments

Pending Bills
₹4.82L
32 invoices

Pharmacy Sales
₹86,420
+12.5%

Lab Tests
186
24 pending
```

Use subtle number animations when page loads.

---

# 5. DASHBOARD CHARTS

Create polished interactive charts.

### Revenue Overview

Line/area chart.

Filters:

```text
7 Days
30 Days
3 Months
6 Months
1 Year
```

Dummy revenue:

```text
₹12.4L
₹14.2L
₹13.8L
₹16.4L
₹18.1L
₹19.6L
```

---

### Patient Statistics

Donut chart:

```text
New Patients
Returning Patients
Male
Female
Children
```

---

### Appointments

Bar chart:

```text
Completed
Scheduled
Cancelled
No Show
```

---

### Bed Occupancy

Create beautiful occupancy visualization:

```text
General Ward      82%
ICU               91%
Private           67%
Semi Private      74%
Emergency         88%
```

---

# 6. RECENT ACTIVITY

Create timeline/card:

```text
Dr. Rahul Sharma completed consultation
5 min ago

Priya Sharma admitted to ICU
12 min ago

CBC report uploaded
18 min ago

Payment ₹4,500 received
25 min ago

New patient registered
32 min ago
```

---

# 7. PATIENTS PAGE

Create a professional patient management page.

Header:

```text
Patients

Manage patient registrations, records and hospital visits.

[+ Register Patient]
```

Table:

```text
UHID
Patient
Age
Gender
Phone
Blood Group
Doctor
Last Visit
Status
Actions
```

Use realistic Indian dummy data.

Example:

```text
MED-2026-001284
Priya Sharma
34
Female
98XXXXXX21
O+
Dr. Rahul Sharma
03 Sep 2026
Active
```

Add:

* Search
* Filters
* Sorting
* Pagination
* Status filters
* Date filter
* View button
* Edit button
* More menu

---

# 8. PATIENT PROFILE

Create a **premium patient profile screen**.

Header:

```text
Priya Sharma

UHID: MED-2026-001284
34 Years • Female • O+

[Book Appointment]
[Admit Patient]
[Create Bill]
```

Tabs:

```text
Overview
Appointments
Medical Records
Prescriptions
Lab Reports
Admissions
Billing
Documents
History
```

Show:

* Current diagnosis
* Allergies
* Vitals
* Current medicines
* Upcoming appointment
* Recent lab reports
* Outstanding balance

Create a medical timeline.

---

# 9. APPOINTMENTS

Create:

### Appointment List

Columns:

```text
Appointment ID
Patient
Doctor
Department
Date
Time
Type
Status
Actions
```

Status badges:

* Scheduled
* Confirmed
* Checked-in
* In Consultation
* Completed
* Cancelled
* No Show

---

## BOOK APPOINTMENT MODAL

Clicking:

```text
+ Book Appointment
```

opens a beautiful modal/drawer.

Fields:

```text
Patient
Department
Doctor
Date
Available Time
Appointment Type
Reason
Notes
```

After clicking Book:

Show:

```text
✓ Appointment booked successfully
```

Add appointment to the table/calendar using frontend state.

---

# 10. CALENDAR

Create beautiful appointment calendar.

Views:

* Month
* Week
* Day

Appointments should appear visually.

Click appointment → open appointment details drawer.

---

# 11. DOCTORS

Create doctor directory.

Cards/table containing:

```text
Dr. Rahul Sharma
Cardiologist
Cardiology
Available

Dr. Priya Mehta
Gynecologist
Gynecology
In Consultation

Dr. Amit Verma
Orthopedic
Orthopedics
Available
```

Doctor profile should show:

* Profile
* Specialization
* Department
* Availability
* Schedule
* Appointments
* Consultation history

---

# 12. OPD

Create OPD dashboard.

Show:

```text
Waiting Patients
24

In Consultation
8

Completed
96

Average Wait Time
18 min
```

Patient queue:

```text
Token
Patient
Doctor
Arrival
Priority
Status
```

Actions:

```text
Call Patient
Start Consultation
Complete
```

---

# 13. CONSULTATION UI

Create a polished doctor consultation interface.

Patient information at top.

Sections:

```text
Chief Complaint
Vitals
Medical History
Allergies
Examination
Diagnosis
Treatment Plan
Prescription
Follow-up
Notes
```

Vitals:

```text
BP
Heart Rate
Temperature
SpO2
Weight
Height
```

Add medicine button.

Save consultation → show success toast.

---

# 14. IPD / ADMISSIONS

Create admission management.

Dashboard cards:

```text
Active Admissions
84

Today's Admissions
24

Today's Discharges
18

Average Stay
4.2 Days
```

Admission table:

```text
Admission ID
Patient
Doctor
Ward
Room
Bed
Admission Date
Status
```

---

# 15. BED MANAGEMENT

Create a **visual bed management screen**.

Example:

```text
GENERAL WARD

Room 101

[Bed 01] OCCUPIED
[Bed 02] AVAILABLE
[Bed 03] OCCUPIED
[Bed 04] CLEANING

Room 102

[Bed 01] AVAILABLE
[Bed 02] OCCUPIED
```

Use visually distinct states:

* Available
* Occupied
* Reserved
* Cleaning
* Maintenance

Click bed → details drawer.

Click Allocate → simulate allocation.

---

# 16. EMERGENCY

Create emergency dashboard.

Show:

```text
Critical Cases
8

Active Cases
24

Waiting
11

Emergency Beds
6
```

Emergency patient cards.

Triage levels:

```text
CRITICAL
URGENT
MODERATE
LOW
```

Critical patients should be visually prominent.

---

# 17. LABORATORY

Create lab dashboard.

Cards:

```text
Pending Orders
42

Samples Collected
68

Processing
34

Reports Ready
86
```

Lab order table.

Workflow:

```text
Ordered
↓
Sample Collected
↓
Processing
↓
Result Ready
↓
Report Released
```

Click order → result entry screen.

Create beautiful lab report preview.

---

# 18. PHARMACY

Create pharmacy dashboard.

Cards:

```text
Today's Sales
₹86,420

Pending Prescriptions
24

Low Stock
12

Expiring Soon
8
```

Medicine table:

```text
Medicine
Category
Batch
Expiry
Stock
Price
Status
```

Use realistic medicine data.

---

# 19. PHARMACY POS

Create attractive pharmacy billing interface.

Left:

```text
Search medicine...
```

Medicine cards.

Right:

```text
Cart

Paracetamol 500mg × 2
₹40

Pantoprazole 40mg × 1
₹25

Subtotal
₹65

Tax
₹3.25

Total
₹68.25

[Complete Sale]
```

Click sale → show successful payment state.

---

# 20. BILLING

Create billing dashboard.

Cards:

```text
Today's Revenue
₹4.82L

Paid
₹3.92L

Pending
₹90K

Refunds
₹18K
```

Invoice table:

```text
Invoice
Patient
Service
Amount
Paid
Balance
Status
Date
```

---

# 21. INVOICE PREVIEW

Create a highly polished printable invoice.

Include:

```text
Hospital Logo
MEDICARE HOSPITAL

Address
Phone
Email
GSTIN

Invoice No.
Patient
UHID
Date

Services
Qty
Rate
Tax
Amount

Subtotal
Discount
Tax
Grand Total

Payment Status
Payment Method
```

Buttons:

```text
Print
Download
Send
```

Print button can simply trigger browser print for prototype.

---

# 22. NURSING

Create nursing dashboard.

Show:

```text
Assigned Patients
32

Critical Patients
4

Vitals Pending
8

Medication Due
12
```

Patient cards.

Vitals modal:

```text
Blood Pressure
Pulse
Temperature
SpO2
Respiration
Pain Score
```

Save → update UI + success toast.

---

# 23. PRESCRIPTIONS

Create prescription list.

Create prescription modal/page.

Fields:

```text
Patient
Medicine
Dosage
Frequency
Duration
Route
Instructions
```

Add multiple medicines.

Create professional prescription preview.

Buttons:

```text
Save
Print
```

---

# 24. INVENTORY

Create inventory dashboard.

Cards:

```text
Total Items
1,284

Stock Value
₹18.4L

Low Stock
28

Purchase Orders
14
```

Inventory table with filters.

Purchase order modal.

---

# 25. STAFF

Create staff management page.

Table:

```text
Employee ID
Name
Department
Designation
Phone
Joining Date
Status
```

Add staff modal.

---

# 26. ATTENDANCE

Create attendance dashboard.

Cards:

```text
Present
284

Absent
18

Late
12

On Leave
24
```

Attendance table/calendar.

---

# 27. REPORTS

Create a premium reports page.

Report cards:

```text
Patient Reports
Appointment Reports
OPD Reports
IPD Reports
Laboratory Reports
Pharmacy Reports
Revenue Reports
Billing Reports
Doctor Reports
Bed Occupancy
Daily Hospital Report
```

Click report → open report screen with:

* Date range
* Filters
* Charts
* Tables
* Export button
* Print button

---

# 28. NOTIFICATIONS

Create notification center.

Examples:

```text
Appointment reminder
5 minutes ago

Lab report ready
12 minutes ago

Low stock: Paracetamol
20 minutes ago

Payment pending
30 minutes ago

Emergency alert
45 minutes ago
```

Unread badge should update.

---

# 29. USERS & ROLES

Create:

### Users table

```text
Name
Email
Role
Department
Status
Last Login
Actions
```

### Roles

Show:

```text
Super Admin
Hospital Admin
Doctor
Receptionist
Nurse
Lab Technician
Pharmacist
Accountant
HR Manager
```

Create attractive permission matrix UI.

---

# 30. ACTIVITY LOG

Create audit log page.

Table:

```text
Time
User
Role
Action
Module
Description
Status
```

Add filters.

---

# 31. SETTINGS

Create modern settings page.

Sections:

```text
Hospital Profile
Departments
Consultation Charges
Billing
Taxes
Notifications
System
Profile
```

Use settings cards/sidebar navigation.

---

# 32. FUNCTIONAL INTERACTIONS

Even though there is no backend, the UI must feel functional.

Implement frontend state for:

### Patient

Add → appears in table.

Edit → updates patient.

Delete → confirmation modal.

### Appointment

Book → appears in table/calendar.

Reschedule → updates date/time.

Cancel → status changes.

Check-in → status changes.

### Bed

Available → Allocate → Occupied.

Occupied → Transfer → another bed.

Discharge → Available.

### Lab

Pending → Processing → Completed.

### Pharmacy

Sale → stock decreases.

### Billing

Create invoice → calculate totals.

Payment → status changes:

```text
Pending
↓
Partially Paid
↓
Paid
```

### Notifications

Click notification → mark as read.

---

# 33. GLOBAL SEARCH

Create functional global search.

Search for:

```text
Patient
UHID
Doctor
Appointment
Invoice
Medicine
```

Show grouped results.

Click result → navigate to relevant page.

---

# 34. MODALS

Use beautiful modals/drawers throughout.

Use:

### Modal

For:

* Add
* Edit
* Delete confirmation
* Forms

### Drawer

For:

* Patient quick view
* Appointment details
* Bed details
* Notifications
* Invoice preview

---

# 35. TOASTS

Implement polished toast notifications.

Examples:

```text
✓ Patient registered successfully

✓ Appointment booked successfully

✓ Bed allocated successfully

✓ Prescription saved successfully

✓ Lab result updated

✓ Payment received

✓ Invoice generated
```

---

# 36. LOADING / EMPTY / ERROR STATES

Every major page should have:

### Loading

Skeleton cards/table.

### Empty

```text
No appointments found

Try changing your filters.
```

### Error

```text
Unable to load data

[Try Again]
```

---

# 37. ANIMATIONS

Use subtle premium animations.

### Page transition

Fade + slight slide.

### Cards

Small hover effect.

### Sidebar

Smooth expand/collapse.

### Modal

Fade + scale.

### Drawer

Slide from right.

### Dropdown

Fade + slide.

### Tables

Row hover.

### KPI

Count-up animation.

### Charts

Smooth initial animation.

Animation duration:

```text
150ms – 300ms
```

No excessive animations.

No bouncing.

No distracting effects.

---

# 38. DARK MODE

Implement a proper dark theme.

Theme toggle in navbar.

Persist theme selection.

Dark mode must look intentionally designed, not simply inverted.

---

# 39. RESPONSIVE UI

Desktop:

* Full sidebar
* Multi-column dashboards
* Full data tables

Tablet:

* Collapsible sidebar
* Responsive grids

Mobile:

* Hamburger navigation
* Single-column cards
* Responsive forms
* Scrollable tables or card-based tables
* Full-width modals

No horizontal page overflow.

---

# 40. DUMMY DATA

Use realistic Indian hospital data.

Create enough data so the application looks populated.

Minimum:

```text
30 Patients
15 Doctors
50 Appointments
20 Admissions
40 Medicines
30 Lab Orders
30 Bills
20 Staff
30 Notifications
30 Activity Logs
```

Use realistic:

* Indian names
* Indian phone numbers
* ₹ currency
* Hospital departments
* Medical terminology
* UHIDs
* Appointment IDs
* Admission IDs
* Invoice IDs
* Lab IDs

Example:

```text
MED-2026-001284
APT-2026-10482
ADM-2026-00482
LAB-2026-08241
INV-2026-04921
RX-2026-03821
```

---

# 41. ROLE DEMO

Include a **Demo Role Selector** on the login screen.

Example:

```text
Login as:

[Super Admin]
[Hospital Admin]
[Doctor]
[Receptionist]
[Nurse]
[Lab Technician]
[Pharmacist]
[Accountant]
[HR Manager]
```

Selecting a role should load the corresponding dashboard and sidebar.

This is for client demonstration.

---

# 42. CLIENT DEMO FLOW

Make sure this demo flow works perfectly:

```text
LOGIN
 ↓
DASHBOARD
 ↓
PATIENTS
 ↓
OPEN PATIENT
 ↓
PATIENT PROFILE
 ↓
BOOK APPOINTMENT
 ↓
APPOINTMENT CALENDAR
 ↓
OPD QUEUE
 ↓
CONSULTATION
 ↓
PRESCRIPTION
 ↓
LAB TEST
 ↓
IPD ADMISSION
 ↓
BED ALLOCATION
 ↓
BILLING
 ↓
PAYMENT
 ↓
DISCHARGE
```

The client should be able to click through this entire journey.

---

# 43. IMPORTANT

Do not create hundreds of visually identical pages.

Each module should have its own appropriate UX.

For example:

* Dashboard → analytics
* Patients → data management
* Appointments → calendar + table
* OPD → queue interface
* IPD → patient/admission management
* Beds → visual bed layout
* Laboratory → workflow
* Pharmacy → POS
* Billing → financial interface
* Nursing → clinical task interface
* Reports → analytics
* Settings → configuration interface

---

# 44. FINAL QUALITY BAR

The final result should look like a **real premium hospital ERP product demo**.

Prioritize:

1. Beautiful UI
2. Professional UX
3. Consistent design system
4. Realistic dummy data
5. Working navigation
6. Working modals
7. Working tables
8. Working filters
9. Working simulated actions
10. Smooth animations
11. Responsive design
12. Client presentation quality

Every important button should do something.

Every page should feel complete.

No:

```text
Lorem ipsum
Coming soon
Under construction
Empty dashboard
Dead buttons
Broken navigation
```

The prototype should feel polished enough to show directly to a hospital client.

## CORE OBJECTIVE

Build a **visual + interactive prototype**, not a backend application.

The client should be able to click around the entire system and understand:

* What the hospital manages
* How patients move through the system
* How appointments work
* How doctors work
* How admissions work
* How beds are managed
* How labs work
* How pharmacy works
* How billing works
* How staff works
* How reports work

The application should communicate the complete hospital workflow visually through an elegant, modern ERP interface.
