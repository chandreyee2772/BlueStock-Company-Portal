# Company Portal Project

## Overview
A full-stack web application for company registration, profile management, and dashboard analytics.  
Frontend: React + Vite  
Backend: Node.js + Express + PostgreSQL

## Features
- User registration and login (JWT authentication)
- Company profile creation and editing
- Image upload (logo/banner via Cloudinary)
- Dashboard with analytics
- Mobile/email verification (Firebase)
- Responsive UI (MUI, react-responsive)

## Tech Stack
- Frontend: React, Vite, Redux Toolkit, Axios, MUI, React Hook Form, React Toastify
- Backend: Node.js, Express, PostgreSQL, JWT, bcrypt, multer, Cloudinary

## Setup

### Backend
1. Install dependencies:
   ```
   npm install
   ```
2. Configure `.env` with your database and secrets.
3. Import the database:
   ```
   pg_restore -U postgres -d company_db path/to/company_db.sql
   ```
4. Start server:
   ```
   node server.js
   ```

### Frontend
1. Install dependencies:
   ```
   npm install
   ```
2. Start dev server:
   ```
   npm run dev
   ```

## API Endpoints
- `POST /api/auth/register` — Register user
- `POST /api/auth/login` — Login user
- `POST /api/company/register` — Register company profile
- `GET /api/company/profile` — Get company profile
- `PUT /api/company/profile` — Update company profile

## Usage
- Open frontend at `http://localhost:5173`
- Backend runs at `http://localhost:5000`
- Register, login, and manage company profiles

## License
MIT
