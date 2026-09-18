from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import SOSRequest
from app.schemas import SOSCreate

router = APIRouter(
    prefix="/api/sos",
    tags=["SOS & Rescue"]
)


# Create SOS request
@router.post("/")
def create_sos(
    data: SOSCreate,
    db: Session = Depends(get_db)
):
    sos = SOSRequest(
        name=data.name,
        phone=data.phone,
        people_count=data.people_count,
        latitude=data.latitude,
        longitude=data.longitude,
        disaster_type=data.disaster_type,
        message=data.message,
        priority="HIGH",
        status="PENDING"
    )

    db.add(sos)
    db.commit()
    db.refresh(sos)

    return {
        "message": "SOS request created successfully",
        "sos_id": sos.id,
        "priority": sos.priority,
        "status": sos.status
    }


# Get all pending SOS requests
@router.get("/pending")
def get_pending_sos(
    db: Session = Depends(get_db)
):
    requests = (
        db.query(SOSRequest)
        .filter(SOSRequest.status == "PENDING")
        .order_by(SOSRequest.created_at.desc())
        .all()
    )

    return requests


# Get all SOS requests
@router.get("/history")
def get_sos_history(
    db: Session = Depends(get_db)
):
    requests = (
        db.query(SOSRequest)
        .order_by(SOSRequest.created_at.desc())
        .limit(100)
        .all()
    )

    return requests


# Get particular SOS request
@router.get("/{sos_id}")
def get_sos(
    sos_id: int,
    db: Session = Depends(get_db)
):
    sos = (
        db.query(SOSRequest)
        .filter(SOSRequest.id == sos_id)
        .first()
    )

    if not sos:
        return {
            "message": "SOS request not found"
        }

    return sos


# Update SOS status
@router.put("/{sos_id}/status")
def update_sos_status(
    sos_id: int,
    status: str,
    db: Session = Depends(get_db)
):
    sos = (
        db.query(SOSRequest)
        .filter(SOSRequest.id == sos_id)
        .first()
    )

    if not sos:
        return {
            "message": "SOS request not found"
        }

    sos.status = status

    db.commit()
    db.refresh(sos)

    return {
        "message": "SOS status updated successfully",
        "sos_id": sos.id,
        "status": sos.status
    }
