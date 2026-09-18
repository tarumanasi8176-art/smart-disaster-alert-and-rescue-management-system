from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Disaster

router = APIRouter(
    prefix="/api/disasters",
    tags=["Disasters"]
)


# Create a disaster record
@router.post("/")
def create_disaster(
    disaster_type: str,
    risk_score: float,
    risk_level: str,
    latitude: float = None,
    longitude: float = None,
    description: str = None,
    db: Session = Depends(get_db)
):
    disaster = Disaster(
        disaster_type=disaster_type,
        risk_score=risk_score,
        risk_level=risk_level,
        latitude=latitude,
        longitude=longitude,
        description=description,
        status="ACTIVE"
    )

    db.add(disaster)
    db.commit()
    db.refresh(disaster)

    return {
        "message": "Disaster created successfully",
        "disaster_id": disaster.id,
        "disaster_type": disaster.disaster_type,
        "risk_score": disaster.risk_score,
        "risk_level": disaster.risk_level
    }


# Get all active disasters
@router.get("/active")
def get_active_disasters(
    db: Session = Depends(get_db)
):
    disasters = (
        db.query(Disaster)
        .filter(Disaster.status == "ACTIVE")
        .order_by(Disaster.created_at.desc())
        .all()
    )

    return disasters


# Get disaster history
@router.get("/history")
def get_disaster_history(
    db: Session = Depends(get_db)
):
    disasters = (
        db.query(Disaster)
        .order_by(Disaster.created_at.desc())
        .limit(100)
        .all()
    )

    return disasters


# Get a particular disaster
@router.get("/{disaster_id}")
def get_disaster(
    disaster_id: int,
    db: Session = Depends(get_db)
):
    disaster = (
        db.query(Disaster)
        .filter(Disaster.id == disaster_id)
        .first()
    )

    if not disaster:
        return {
            "message": "Disaster not found"
        }

    return disaster


# Update disaster status
@router.put("/{disaster_id}/status")
def update_disaster_status(
    disaster_id: int,
    status: str,
    db: Session = Depends(get_db)
):
    disaster = (
        db.query(Disaster)
        .filter(Disaster.id == disaster_id)
        .first()
    )

    if not disaster:
        return {
            "message": "Disaster not found"
        }

    disaster.status = status

    db.commit()
    db.refresh(disaster)

    return {
        "message": "Disaster status updated successfully",
        "disaster_id": disaster.id,
        "status": disaster.status
    }