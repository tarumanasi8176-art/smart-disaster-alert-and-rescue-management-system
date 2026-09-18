from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class SensorDataCreate(BaseModel):
    device_id: str

    water_level: float = 0
    temperature: float = 0
    humidity: float = 0
    gas_level: float = 0
    vibration: float = 0
    rainfall: float = 0
    soil_moisture: float = 0

    latitude: Optional[float] = None
    longitude: Optional[float] = None


class SensorDataResponse(BaseModel):
    id: int
    device_id: str

    water_level: float
    temperature: float
    humidity: float
    gas_level: float
    vibration: float
    rainfall: float
    soil_moisture: float

    risk_score: float
    risk_level: str
    disaster_type: Optional[str]

    latitude: Optional[float]
    longitude: Optional[float]

    created_at: Optional[datetime]

    class Config:
        from_attributes = True


class SOSCreate(BaseModel):
    name: str
    phone: str
    people_count: int = 1

    latitude: Optional[float] = None
    longitude: Optional[float] = None

    disaster_type: Optional[str] = None
    message: Optional[str] = None