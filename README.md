# Full Stack Challenge - Notes Application

This is a simple web application that allows users to create, archive, and categorize notes with tags. The project is structured as a Single Page Application (SPA) with a NestJS backend and a React frontend.

---

## Technologies Used

### Backend
- **Framework:** NestJS
- **Language:** TypeScript
- **Database:** MySQL
- **ORM:** TypeORM
- **Validation:** class-validator, class-transformer

### Frontend
- **Library:** React (with Vite)
- **Language:** TypeScript
- **HTTP Client:** Axios
- **Styling:** Custom CSS Modules

### Environment
- **Node.js:** v18.0 or higher
- **Package Manager:** pnpm

---

## Prerequisites

To run this project, you will need the following installed on your system:
- Node.js (v18 or higher recommended)
- pnpm
- A running MySQL server
- Git

---

## Installation and Setup

1.  **Clone the repository:**
    ```bash
    git clone <YOUR_REPOSITORY_URL>
    cd <repository-folder>
    ```

2.  **Database Configuration:**
    - Make sure your MySQL server is running.
    - Create a new database named `notes_app_db`.
    - Open the `backend/src/app.module.ts` file and update the `username` and `password` fields with your MySQL credentials.

3.  **Install Dependencies:**
    Run the setup script from the root directory. This will install all dependencies for both the backend and the frontend.
    ```bash
    ./setup.sh
    ```
    *Note for Windows users:* If you are on a non-Unix shell (like CMD or PowerShell), you may need to run the commands inside `setup.sh` manually:
    ```bash
    # In the root directory
    cd backend && pnpm install
    cd ../frontend && pnpm install
    ```

---

## Running the Application

You will need two separate terminals to run the application.

**Terminal 1 (Backend):**
```bash
cd backend
pnpm run start:dev
```
The backend server will be running on `http://localhost:3000`.

**Terminal 2 (Frontend):**
```bash
cd frontend
pnpm run dev
```
The frontend application will be available at `http://localhost:5173`.

---
## User Model

The application operates with a single, simulated user with `id: 1` and email `test@example.com`. All notes created through the API will be associated with this user.
