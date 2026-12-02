
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.exc import SQLAlchemyError

from backend.app.database.database import test_db_connection
from backend.app.routes.auth import router as auth_router

# Import model so SQLAlchemy knows about it
from backend.app.models import user


# Create FastAPI application
app = FastAPI(
    title="FaceLab AI",
    description="AI-powered face analysis platform",
    version="1.0.0"
)


# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Register authentication routes
app.include_router(auth_router)


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to FaceLab AI Backend!",
        "status": "Running successfully"
    }


# Health check endpoint
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "FaceLab AI"
    }


# Database connection endpoint
@app.get("/db-check")
def database_check():
    try:
        result = test_db_connection()

        return {
            "database": "PostgreSQL",
            "status": "connected",
            "test_result": result
        }

    except SQLAlchemyError:
        raise HTTPException(
            status_code=503,
            detail="Database connection failed. Check your configuration."
        )

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="An unexpected database error occurred."
        )
