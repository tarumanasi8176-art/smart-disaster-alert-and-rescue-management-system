from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Alert


router = APIRouter(
    prefix="/api/alerts",
    tags=["Alerts"]
)


@router.post("/")
def create_alert(
    disaster_type: str,
    risk_score: float,
    risk_level: str,
    message: str,
    latitude: float = None,
    longitude: float = None,
    db: Session = Depends(get_db)
):
    alert = Alert(
        disaster_type=disaster_type,
        risk_score=risk_score,
        risk_level=risk_level,
        message=message,
        latitude=latitude,
        longitude=longitude,
        status="ACTIVE"
    )

    db.add(alert)
    db.commit()
    db.refresh(alert)

    return {
        "message": "Emergency alert created successfully",
        "alert_id": alert.id,
        "disaster_type": alert.disaster_type,
        "risk_level": alert.risk_level,
        "status": alert.status
    }


@router.get("/active")
def get_active_alerts(
    db: Session = Depends(get_db)
):
    return (
        db.query(Alert)
        .filter(Alert.status == "ACTIVE")
        .order_by(Alert.created_at.desc())
        .all()
    )


@router.get("/history")
def get_alert_history(
    db: Session = Depends(get_db)
):
    return (
        db.query(Alert)
        .order_by(Alert.created_at.desc())
        .limit(100)
        .all()
    )


@router.put("/{alert_id}/status")
def update_alert_status(
    alert_id: int,
    status: str,
    db: Session = Depends(get_db)
):
    alert = (
        db.query(Alert)
        .filter(Alert.id == alert_id)
        .first()
    )

    if not alert:
        return {
            "message": "Alert not found"
        }

    alert.status = status

    db.commit()
    db.refresh(alert)

    return {
        "message": "Alert status updated successfully",
        "alert_id": alert.id,
        "status": alert.status
    }