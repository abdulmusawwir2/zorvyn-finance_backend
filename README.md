# Finance Data Processing Backend

## 🚀 Overview

This project is a backend system for a finance dashboard that manages users, financial records, and analytics with role-based access control.

It is built using Node.js, Express, TypeScript, and MongoDB, focusing on clean architecture, scalability, and secure API design.

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* TypeScript
* MongoDB (Mongoose)
* JWT Authentication
* Bcrypt (Password Hashing)

---

## 📂 Project Structure

src/
controllers/
services/
models/
routes/
middleware/
config/
utils/

---

## 🔐 Features

### 1. User & Role Management

* User registration and login
* Roles: Viewer, Analyst, Admin
* JWT-based authentication
* Role-based access control

### 2. Financial Records

* Create, update, delete records
* Fields: amount, type, category, date, notes
* Filtering by type, category, and date

### 3. Dashboard APIs

* Total income and expenses
* Net balance calculation
* Category-wise breakdown
* Recent transactions

### 4. Access Control

* Viewer → read only
* Analyst → read + analytics
* Admin → full access

### 5. Validation & Error Handling

* Input validation
* Centralized error handling
* Proper HTTP status codes

### 6. Pagination (Bonus)

* Efficient record listing with page & limit

---

## 🔧 Setup Instructions

1. Clone the repository

2. Install dependencies:
   npm install

3. Create .env file:
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/finance-db
   JWT_SECRET=your_secret

4. Run server:
   npm run dev

---

## 📡 API Endpoints

### Auth

* POST /api/auth/register
* POST /api/auth/login

### Records

* POST /api/records (Admin)
* GET /api/records (Admin, Analyst)
* PUT /api/records/:id (Admin)
* DELETE /api/records/:id (Admin)

### Dashboard

* GET /api/dashboard/summary
* GET /api/dashboard/category
* GET /api/dashboard/recent

---

## 🧠 Assumptions

* Each user manages their own financial records
* Role-based restrictions are enforced at middleware level
* MongoDB is used for flexible schema design

---

## ✨ Improvements (Future Scope)

* Add frontend dashboard
* Add refresh tokens
* Add unit tests
* Add rate limiting

---

## 👨‍💻 Author

Abdul Musawwir
