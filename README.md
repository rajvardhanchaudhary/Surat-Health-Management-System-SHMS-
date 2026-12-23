# Surat Health Management System

## Overview
Surat Health Management System (SHMS) is a comprehensive platform designed to manage healthcare facility operations including patient registration, clinical data management, billing, appointment scheduling, inventory control, and more. The system features modular design with role-based access tailored to the needs of patients, doctors, administrative and support staff.

---

## Project Structure
- **backend/** – .NET 8 Web API service using EF Core with SQLite, JWT authentication, SignalR, and Swagger for API documentation.
- **frontend/** – React 18 + TypeScript SPA built with Vite, using TailwindCSS, React Router, and Axios.
- **devops/** – Dockerfiles for backend and frontend, docker-compose configuration, and GitHub Actions CI workflow.

---

## Setup Instructions

### Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Update the JWT Key in `appsettings.json` with a secure key.
3. Restore dependencies:
   ```bash
   dotnet restore
   ```
4. Run database migrations and update the database (if implemented).
5. Run the backend API:
   ```bash
   dotnet run
   ```

Runs by default on `http://localhost:5000`

### Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Copy `.env.example` to `.env` and update `VITE_API_URL` if backend URL differs.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run development server:
   ```bash
   npm run dev
   ```

Runs by default on `http://localhost:5173`


### Running via Docker (
Ensure you have Docker installed)

1. From the root project directory:
   ```bash
   docker-compose -f devops/docker-compose.yml up --build
   ```

2. Backend will be available on port 5000, Frontend on port 5173.

---

## Testing
- Currently no automated tests configured.

---

## Roles Involved
- Backend Developers
- Frontend Developers
- Designers
- DevOps Engineers
- QA Engineers

---

# Contact
For questions or contributions, please reach out on the project repository or issue tracker.
