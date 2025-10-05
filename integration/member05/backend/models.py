"""
Pydantic models for the Cyberpunk Event Planner API
"""
from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
from enum import Enum

class ActivityType(str, Enum):
    HIKING = "hiking"
    CONCERTS = "concerts"
    FISHING = "fishing"
    SPORTS = "sports"
    FESTIVALS = "festivals"
    OUTDOOR = "outdoor"
    INDOOR = "indoor"

class AlertType(str, Enum):
    WEATHER = "weather"
    EVENT = "event"
    SYSTEM = "system"

class AlertSeverity(str, Enum):
    INFO = "info"
    WARNING = "warning"
    CRITICAL = "critical"

# User Models
class UserSignUp(BaseModel):
    email: EmailStr
    password: str
    full_name: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserProfile(BaseModel):
    id: str
    email: str
    full_name: Optional[str] = None
    avatar_url: Optional[str] = None
    total_events: int = 0
    total_alerts: int = 0
    last_login: Optional[datetime] = None
    created_at: Optional[datetime] = None

class UserProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    avatar_url: Optional[str] = None

# Preference Models
class UserPreference(BaseModel):
    id: Optional[str] = None
    user_id: str
    activity_type: ActivityType
    enabled: bool = True
    notification_enabled: bool = True
    created_at: Optional[datetime] = None

class PreferenceUpdate(BaseModel):
    activity_type: ActivityType
    enabled: bool
    notification_enabled: bool

# Event Models
class EventCreate(BaseModel):
    title: str
    description: Optional[str] = None
    event_date: datetime
    location: str
    activity_type: ActivityType
    weather_condition: Optional[str] = None
    temperature: Optional[float] = None

class Event(BaseModel):
    id: str
    title: str
    description: Optional[str] = None
    event_date: datetime
    location: str
    activity_type: ActivityType
    weather_condition: Optional[str] = None
    temperature: Optional[float] = None
    created_by: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    is_saved: Optional[bool] = False  # For user-specific data

class EventUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    event_date: Optional[datetime] = None
    location: Optional[str] = None
    activity_type: Optional[ActivityType] = None
    weather_condition: Optional[str] = None
    temperature: Optional[float] = None

# Alert Models
class AlertCreate(BaseModel):
    user_id: str
    title: str
    message: str
    alert_type: AlertType
    severity: AlertSeverity = AlertSeverity.INFO
    expires_at: Optional[datetime] = None

class Alert(BaseModel):
    id: str
    user_id: str
    title: str
    message: str
    alert_type: AlertType
    severity: AlertSeverity
    read: bool = False
    created_at: Optional[datetime] = None
    expires_at: Optional[datetime] = None

class AlertUpdate(BaseModel):
    read: Optional[bool] = None

# Response Models
class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserProfile

class MessageResponse(BaseModel):
    message: str
    success: bool = True

class StatsResponse(BaseModel):
    total_events: int
    saved_events: int
    total_alerts: int
    unread_alerts: int
    recent_activity: List[str]
    preferred_activities: List[str]

# Activity Models
class UserActivity(BaseModel):
    id: str
    user_id: str
    action: str
    details: Optional[dict] = None
    created_at: Optional[datetime] = None

# Weather Models (for integration)
class WeatherData(BaseModel):
    location: str
    temperature: float
    condition: str
    humidity: Optional[float] = None
    wind_speed: Optional[float] = None
    description: str
