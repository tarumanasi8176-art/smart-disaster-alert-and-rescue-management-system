from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app import models

from app.routers import sensors
from app.routers import disasters
from app.routers import sos
from app.routers import alerts

# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Smart Disaster Alert & Rescue Management System"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Routers
app.include_router(sensors.router)
app.include_router(disasters.router)
app.include_router(sos.router)
app.include_router(alerts.router)

@app.get("/")
def root():
    return {
        "message": "Smart Disaster Alert & Rescue Management System API"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }