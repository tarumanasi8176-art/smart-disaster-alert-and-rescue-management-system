from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import SensorData, Disaster, Alert
from app.schemas import SensorDataCreate
from app.risk_engine import calculate_risk

router = APIRouter(
    prefix="/api/sensors",
    tags=["Sensors"]
)


@router.post("/")
def create_sensor_data(
    data: SensorDataCreate,
    db: Session = Depends(get_db)
):
    # 1. Calculate disaster risk
    risk_result = calculate_risk(
        water_level=data.water_level,
        temperature=data.temperature,
        gas_level=data.gas_level,
        vibration=data.vibration,
        rainfall=data.rainfall,
        soil_moisture=data.soil_moisture
    )

    # 2. Save sensor data
    sensor = SensorData(
        device_id=data.device_id,
        water_level=data.water_level,
        temperature=data.temperature,
        humidity=data.humidity,
        gas_level=data.gas_level,
        vibration=data.vibration,
        rainfall=data.rainfall,
        soil_moisture=data.soil_moisture,
        risk_score=risk_result["risk_score"],
        risk_level=risk_result["risk_level"],
        disaster_type=risk_result["disaster_type"],
        latitude=data.latitude,
        longitude=data.longitude
    )

    db.add(sensor)
    db.commit()
    db.refresh(sensor)

    disaster_id = None
    alert_id = None

    # 3. Automatically create Disaster + Alert
    if (
        risk_result["risk_level"] != "SAFE"
        and risk_result["disaster_type"] != "NORMAL"
    ):

        disaster_type = risk_result["disaster_type"]
        risk_score = risk_result["risk_score"]
        risk_level = risk_result["risk_level"]

        # Create Disaster
        disaster = Disaster(
            disaster_type=disaster_type,
            risk_score=risk_score,
            risk_level=risk_level,
            latitude=data.latitude,
            longitude=data.longitude,
            status="ACTIVE",
            description=f"{disaster_type} detected by device {data.device_id}"
        )

        db.add(disaster)
        db.commit()
        db.refresh(disaster)

        disaster_id = disaster.id

        # Create Alert
        alert = Alert(
            disaster_type=disaster_type,
            risk_score=risk_score,
            risk_level=risk_level,
            message=(
                f"Emergency Alert: {disaster_type} detected. "
                f"Risk level is {risk_level}. "
                f"Immediate attention required."
            ),
            latitude=data.latitude,
            longitude=data.longitude,
            status="ACTIVE"
        )

        db.add(alert)
        db.commit()
        db.refresh(alert)

        alert_id = alert.id

    return {
        "message": "Sensor data received successfully",
        "sensor_id": sensor.id,
        "risk_score": risk_result["risk_score"],
        "risk_level": risk_result["risk_level"],
        "disaster_type": risk_result["disaster_type"],
        "disaster_id": disaster_id,
        "alert_id": alert_id
    }


@router.get("/latest")
def get_latest_sensor_data(
    db: Session = Depends(get_db)
):
    sensor = (
        db.query(SensorData)
        .order_by(SensorData.created_at.desc())
        .first()
    )

    return sensor


@router.get("/history")
def get_sensor_history(
    db: Session = Depends(get_db)
):
    return (
        db.query(SensorData)
        .order_by(SensorData.created_at.desc())
        .limit(50)
        .all()
    )