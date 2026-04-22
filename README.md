# Lab 6 - Student Records System

## Summary
This project is a React Native application built with Expo Router for managing student records. The app supports record creation, editing, deletion, searching, sorting, filtering, analytics, and local persistence. It is designed as a single cohesive system where validation rules and derived academic logic remain consistent across all views.

## Features
- Create student records
- Edit existing student records
- Delete student records
- View all students
- Search by name, student ID, or major
- Sort by name, GPA, graduation year, and units
- Filter by major, academic standing, risk level, and registration hold
- Local data persistence with AsyncStorage
- Load sample data
- Clear all stored data
- Analytics dashboard
- Risk-focused dashboard

## Student Fields
Each student record includes:
- Name
- Student ID
- Age
- GPA
- Major
- Units
- Graduation Year
- Unpaid Dues

## Validation Rules
The application validates records before saving:
- Name is required
- Student ID is required and must be unique
- Age must be numeric and between 16 and 100
- GPA must be numeric and between 0.0 and 4.0
- Major is required
- Units must be numeric and between 0 and 24
- Graduation year must be numeric and between 2024 and 2035
- Unpaid dues must be numeric and cannot be negative

## Derived Logic
The following values are computed dynamically and are not stored redundantly:
- Academic Standing
- Enrollment Load
- Registration Hold
- Risk Level

### Academic Standing
- Excellent: GPA >= 3.5
- Good: GPA >= 2.0
- Probation: GPA >= 1.0 and below 2.0
- Dismissal Risk: GPA below 1.0

### Enrollment Load
- Full-Time: 12 or more units
- Part-Time: 6 to 11 units
- Underloaded: below 6 units

### Registration Hold
A student has a registration hold if:
- academic standing is Probation or Dismissal Risk
- or unpaid dues are greater than 0

### Risk Level
- High: GPA below 2.0, or unpaid dues above 500, or units below 6
- Medium: GPA below 2.5, or unpaid dues above 0, or units below 12
- Low: otherwise

## Views
### Students View
Used for:
- browsing all records
- searching, sorting, and filtering
- adding, editing, and deleting students

### Analytics View
Displays:
- total number of students
- average GPA
- highest performing student
- distribution by academic standing
- number of students with holds
- grouped metrics by major

### Risk View
Displays students who are flagged due to:
- medium or high risk
- registration holds
- weak academic standing or financial issues

## Logic Consistency Across Views
This application keeps logic consistent by centralizing it into utility files:
- `utils/validation.js` handles validation rules
- `utils/derived.js` handles computed academic values
- `utils/filterSort.js` handles search, sorting, and filtering as one pipeline
- `context/StudentContext.js` acts as the single source of truth for student data

Because the same helper functions are reused throughout the app, derived values remain consistent across all views and workflows.

## Packages Used
- Expo
- Expo Router
- React Native
- AsyncStorage

## Installation
```bash
npm install