# Lab 6 - Student Records System

## Summary
This project is a React Native application built with Expo Router for managing student records. The app supports record creation, editing, deletion, searching, sorting, filtering, analytics, and local persistence. It is designed as a cohesive system where validation rules and derived academic logic remain consistent across all views.

---

## Features
- Create student records
- Edit existing student records
- Delete student records (with confirmation)
- View all students
- Search by name, student ID, or major
- Sort by name, GPA, graduation year, and units
- Filter by major, academic standing, risk level, and registration hold
- Local data persistence with AsyncStorage
- Load sample data
- Clear all stored data
- Analytics dashboard
- Risk-focused dashboard

---

## Installation

1. Clone the repository:
```bash
git clone https://github.com/brendaMurillo/lab6
cd lab6
Install dependencies:
npm install
Setup

This application requires:

Node.js
npm

The project uses Expo, React Native, Expo Router, and AsyncStorage.

If AsyncStorage is not installed automatically, run:

npx expo install @react-native-async-storage/async-storage
Running the Application

Start the development server:

npx expo start

Then:

Press w to open in a web browser
OR scan the QR code using Expo Go on your phone
How to Use the Application
Students Tab
View all student records
Click Add Student to create a new record
Fill out the form and save
Use Edit to update an existing student
Use Delete to remove a student (with confirmation)
Use search, sorting, and filters together to refine results
Click Load Sample Data to populate example records
Click Clear All to remove all stored data
Form Screen
Enter student details
Validation prevents invalid data from being saved
Saving creates or updates a student record
Analytics Tab

Displays:

Total number of students
Average GPA
Highest performing student
Distribution by academic standing
Number of students with holds
Grouped metrics by major
Risk Tab

Displays students flagged for:

Low GPA
Unpaid dues
Low enrollment load
Registration holds
Required Packages

This project uses:

Expo
React Native
Expo Router
React
AsyncStorage (@react-native-async-storage/async-storage)
Data Persistence
Student data is stored locally using AsyncStorage
Data persists between sessions
Users can load sample data or clear all stored records
Consistent Application Logic

This application maintains consistent logic by centralizing functionality into shared modules:

context/StudentContext.js
Acts as the single source of truth for student data
Handles create, update, delete, and persistence operations
utils/validation.js
Contains all validation rules
Ensures consistent enforcement across the application
utils/derived.js
Computes academic standing, enrollment load, registration hold, and risk level
Prevents redundant data storage by deriving values dynamically
utils/filterSort.js
Handles search, sorting, and filtering in one pipeline
Ensures consistent results across all interactions

This structure ensures:

no duplicated logic
consistent calculations
predictable data flow
immediate updates across all views and analytics