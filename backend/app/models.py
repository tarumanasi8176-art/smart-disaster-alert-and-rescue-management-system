from sqlalchemy import Column, Integer, String, Float, DateTime, Text
from sqlalchemy.sql import func

from app.database import Base


class SensorData(Base):
    __tablename__ = "sensor_data"

    id = Column(Integer, primary_key=True, index=True)
    device_id = Column(String(100), nullable=False)

    water_level = Column(Float, default=0)
    temperature = Column(Float, default=0)
    humidity = Column(Float, default=0)
    gas_level = Column(Float, default=0)
    vibration = Column(Float, default=0)
    rainfall = Column(Float, default=0)
    soil_moisture = Column(Float, default=0)

    risk_score = Column(Float, default=0)
    risk_level = Column(String(20), default="SAFE")
    disaster_type = Column(String(50), nullable=True)

    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)

    created_at = Column(DateTime, server_default=func.now())


class Disaster(Base):
    __tablename__ = "disasters"

    id = Column(Integer, primary_key=True, index=True)

    disaster_type = Column(String(50), nullable=False)
    risk_score = Column(Float, default=0)
    risk_level = Column(String(20), default="WARNING")

    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)

    status = Column(String(30), default="ACTIVE")
    description = Column(Text, nullable=True)

    created_at = Column(DateTime, server_default=func.now())


class SOSRequest(Base):
    __tablename__ = "sos_requests"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100), nullable=False)
    phone = Column(String(20), nullable=False)
    people_count = Column(Integer, default=1)

    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)

    disaster_type = Column(String(50), nullable=True)

    priority = Column(String(20), default="HIGH")
    status = Column(String(30), default="PENDING")

    message = Column(Text, nullable=True)

    created_at = Column(DateTime, server_default=func.now())


class Alert(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)

    disaster_type = Column(String(50), nullable=False)
    risk_score = Column(Float, default=0)
    risk_level = Column(String(20), default="WARNING")

    message = Column(Text, nullable=False)

    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)

    status = Column(String(20), default="ACTIVE")

    created_at = Column(DateTime, server_default=func.now())