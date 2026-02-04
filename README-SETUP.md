# Setup Instructions for Employee Management System

## Backend (FastAPI)
1. Navigate to the backend directory:
   cd backend
2. Run the FastAPI server:
   uvicorn main:app --reload
   - The API will be available at http://localhost:8000

## Frontend (React)
1. Navigate to the frontend directory:
   cd frontend
2. Start the React app:
   npm start
   - The app will be available at http://localhost:3000

## Usage
- The React frontend will communicate with the FastAPI backend for all employee management operations.
- Ensure MySQL is running and the 'employee' database with 'empdata' table exists.

## Troubleshooting
- If you encounter CORS errors, add FastAPI CORS middleware in backend/main.py:

from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

- If you see connection errors, check your MySQL credentials and database setup.

## Customization
- You can extend the React UI and FastAPI endpoints for more features as needed.
