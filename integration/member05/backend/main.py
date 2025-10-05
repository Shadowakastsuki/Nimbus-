"""
Cyberpunk Event Planner - FastAPI Backend
Main application with all API endpoints
"""
import os
from datetime import datetime, timedelta
from typing import List, Optional
from fastapi import FastAPI, HTTPException, Depends, status, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
import uvicorn

# Import our modules
from models import *
from auth import auth_manager, get_current_user, get_current_user_profile, supabase

load_dotenv()

# Create FastAPI app
app = FastAPI(
    title="Nimbus API",
    description="Nimbus - A futuristic event planning API with personalization features",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check endpoint
@app.get("/", response_model=MessageResponse)
async def root():
    return MessageResponse(
        message="🚀 Nimbus API is running!",
        success=True
    )

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow()}

# Authentication Endpoints
@app.post("/auth/signup", response_model=AuthResponse)
async def signup(user_data: UserSignUp):
    """Register a new user"""
    try:
        response = await auth_manager.sign_up(
            email=user_data.email,
            password=user_data.password,
            full_name=user_data.full_name
        )
        
        if response.user:
            # Get or create user profile
            profile = await auth_manager.get_user_profile(response.user.id)
            
            return AuthResponse(
                access_token=response.session.access_token,
                user=UserProfile(**profile)
            )
        else:
            raise HTTPException(status_code=400, detail="Registration failed")
            
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/auth/login", response_model=AuthResponse)
async def login(user_data: UserLogin):
    """Authenticate user"""
    try:
        response = await auth_manager.sign_in(
            email=user_data.email,
            password=user_data.password
        )
        
        if response.user:
            # Get user profile
            profile = await auth_manager.get_user_profile(response.user.id)
            
            return AuthResponse(
                access_token=response.session.access_token,
                user=UserProfile(**profile)
            )
        else:
            raise HTTPException(status_code=401, detail="Invalid credentials")
            
    except Exception as e:
        raise HTTPException(status_code=401, detail=str(e))

@app.post("/auth/logout", response_model=MessageResponse)
async def logout(current_user = Depends(get_current_user)):
    """Sign out current user"""
    try:
        await auth_manager.sign_out(current_user.id)
        return MessageResponse(message="Successfully logged out")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# User Profile Endpoints
@app.get("/profile", response_model=UserProfile)
async def get_profile(profile = Depends(get_current_user_profile)):
    """Get current user's profile"""
    return UserProfile(**profile)

@app.put("/profile", response_model=UserProfile)
async def update_profile(
    profile_update: UserProfileUpdate,
    current_user = Depends(get_current_user)
):
    """Update current user's profile"""
    try:
        update_data = profile_update.dict(exclude_unset=True)
        update_data["updated_at"] = datetime.utcnow().isoformat()
        
        response = supabase.table("user_profiles").update(update_data).eq("id", current_user.id).execute()
        
        if response.data:
            await auth_manager.log_user_activity(current_user.id, "profile_updated", update_data)
            return UserProfile(**response.data[0])
        else:
            raise HTTPException(status_code=404, detail="Profile not found")
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/profile/stats", response_model=StatsResponse)
async def get_user_stats(current_user = Depends(get_current_user)):
    """Get user statistics and activity summary"""
    try:
        # Get saved events count
        saved_events = supabase.table("saved_events").select("id").eq("user_id", current_user.id).execute()
        
        # Get total events created by user
        created_events = supabase.table("events").select("id").eq("created_by", current_user.id).execute()
        
        # Get alerts count
        alerts = supabase.table("alerts").select("id, read").eq("user_id", current_user.id).execute()
        unread_alerts = len([a for a in alerts.data if not a.get("read", False)])
        
        # Get user preferences
        preferences = supabase.table("user_preferences").select("activity_type").eq("user_id", current_user.id).eq("enabled", True).execute()
        preferred_activities = [p["activity_type"] for p in preferences.data]
        
        # Get recent activity
        recent_activity = supabase.table("user_activity").select("action").eq("user_id", current_user.id).order("created_at", desc=True).limit(5).execute()
        recent_actions = [a["action"] for a in recent_activity.data]
        
        return StatsResponse(
            total_events=len(created_events.data),
            saved_events=len(saved_events.data),
            total_alerts=len(alerts.data),
            unread_alerts=unread_alerts,
            recent_activity=recent_actions,
            preferred_activities=preferred_activities
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# User Preferences Endpoints
@app.get("/preferences", response_model=List[UserPreference])
async def get_preferences(current_user = Depends(get_current_user)):
    """Get user's activity preferences"""
    try:
        response = supabase.table("user_preferences").select("*").eq("user_id", current_user.id).execute()
        return [UserPreference(**pref) for pref in response.data]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/preferences", response_model=UserPreference)
async def create_preference(
    preference: PreferenceUpdate,
    current_user = Depends(get_current_user)
):
    """Create or update a user preference"""
    try:
        pref_data = {
            "user_id": current_user.id,
            "activity_type": preference.activity_type,
            "enabled": preference.enabled,
            "notification_enabled": preference.notification_enabled
        }

        # Use upsert to handle create or update
        response = supabase.table("user_preferences").upsert(pref_data).execute()

        if response.data:
            await auth_manager.log_user_activity(current_user.id, "preference_updated", pref_data)
            return UserPreference(**response.data[0])
        else:
            raise HTTPException(status_code=400, detail="Failed to update preference")

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.put("/preferences/{activity_type}", response_model=UserPreference)
async def update_preference(
    activity_type: ActivityType,
    preference: PreferenceUpdate,
    current_user = Depends(get_current_user)
):
    """Update a specific preference"""
    try:
        update_data = preference.dict(exclude_unset=True)

        response = supabase.table("user_preferences").update(update_data).eq("user_id", current_user.id).eq("activity_type", activity_type).execute()

        if response.data:
            await auth_manager.log_user_activity(current_user.id, "preference_updated", update_data)
            return UserPreference(**response.data[0])
        else:
            raise HTTPException(status_code=404, detail="Preference not found")

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Event Endpoints
@app.get("/events", response_model=List[Event])
async def get_events(
    activity_type: Optional[ActivityType] = Query(None),
    limit: int = Query(50, le=100),
    offset: int = Query(0, ge=0),
    current_user = Depends(get_current_user)
):
    """Get events with optional filtering"""
    try:
        query = supabase.table("events").select("*")

        if activity_type:
            query = query.eq("activity_type", activity_type)

        # Get events
        response = query.order("event_date", desc=False).range(offset, offset + limit - 1).execute()

        # Check which events are saved by the user
        saved_events = supabase.table("saved_events").select("event_id").eq("user_id", current_user.id).execute()
        saved_event_ids = {se["event_id"] for se in saved_events.data}

        events = []
        for event_data in response.data:
            event = Event(**event_data)
            event.is_saved = event.id in saved_event_ids
            events.append(event)

        return events

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/events", response_model=Event)
async def create_event(
    event: EventCreate,
    current_user = Depends(get_current_user)
):
    """Create a new event"""
    try:
        event_data = event.dict()
        event_data["created_by"] = current_user.id
        event_data["created_at"] = datetime.utcnow().isoformat()

        response = supabase.table("events").insert(event_data).execute()

        if response.data:
            await auth_manager.log_user_activity(current_user.id, "event_created", {"event_id": response.data[0]["id"]})
            return Event(**response.data[0])
        else:
            raise HTTPException(status_code=400, detail="Failed to create event")

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/events/{event_id}", response_model=Event)
async def get_event(
    event_id: str,
    current_user = Depends(get_current_user)
):
    """Get a specific event"""
    try:
        response = supabase.table("events").select("*").eq("id", event_id).execute()

        if response.data:
            # Check if event is saved by user
            saved = supabase.table("saved_events").select("id").eq("user_id", current_user.id).eq("event_id", event_id).execute()

            event = Event(**response.data[0])
            event.is_saved = len(saved.data) > 0
            return event
        else:
            raise HTTPException(status_code=404, detail="Event not found")

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Saved Events Endpoints
@app.post("/events/{event_id}/save", response_model=MessageResponse)
async def save_event(
    event_id: str,
    current_user = Depends(get_current_user)
):
    """Save/favorite an event"""
    try:
        # Check if event exists
        event_check = supabase.table("events").select("id").eq("id", event_id).execute()
        if not event_check.data:
            raise HTTPException(status_code=404, detail="Event not found")

        # Save the event
        save_data = {
            "user_id": current_user.id,
            "event_id": event_id,
            "saved_at": datetime.utcnow().isoformat()
        }

        response = supabase.table("saved_events").upsert(save_data).execute()

        if response.data:
            await auth_manager.log_user_activity(current_user.id, "event_saved", {"event_id": event_id})
            return MessageResponse(message="Event saved successfully")
        else:
            raise HTTPException(status_code=400, detail="Failed to save event")

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.delete("/events/{event_id}/save", response_model=MessageResponse)
async def unsave_event(
    event_id: str,
    current_user = Depends(get_current_user)
):
    """Remove event from saved/favorites"""
    try:
        response = supabase.table("saved_events").delete().eq("user_id", current_user.id).eq("event_id", event_id).execute()

        await auth_manager.log_user_activity(current_user.id, "event_unsaved", {"event_id": event_id})
        return MessageResponse(message="Event removed from favorites")

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/events/saved", response_model=List[Event])
async def get_saved_events(current_user = Depends(get_current_user)):
    """Get user's saved/favorite events"""
    try:
        # Get saved events with event details
        response = supabase.table("saved_events").select("""
            event_id,
            events (*)
        """).eq("user_id", current_user.id).execute()

        events = []
        for saved in response.data:
            if saved.get("events"):
                event = Event(**saved["events"])
                event.is_saved = True
                events.append(event)

        return events

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Alerts Endpoints
@app.get("/alerts", response_model=List[Alert])
async def get_alerts(
    unread_only: bool = Query(False),
    limit: int = Query(20, le=50),
    current_user = Depends(get_current_user)
):
    """Get user's alerts"""
    try:
        query = supabase.table("alerts").select("*").eq("user_id", current_user.id)

        if unread_only:
            query = query.eq("read", False)

        response = query.order("created_at", desc=True).limit(limit).execute()

        return [Alert(**alert) for alert in response.data]

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.put("/alerts/{alert_id}", response_model=Alert)
async def update_alert(
    alert_id: str,
    alert_update: AlertUpdate,
    current_user = Depends(get_current_user)
):
    """Update alert (mark as read/unread)"""
    try:
        update_data = alert_update.dict(exclude_unset=True)

        response = supabase.table("alerts").update(update_data).eq("id", alert_id).eq("user_id", current_user.id).execute()

        if response.data:
            return Alert(**response.data[0])
        else:
            raise HTTPException(status_code=404, detail="Alert not found")

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/alerts/mark-all-read", response_model=MessageResponse)
async def mark_all_alerts_read(current_user = Depends(get_current_user)):
    """Mark all alerts as read"""
    try:
        supabase.table("alerts").update({"read": True}).eq("user_id", current_user.id).execute()

        await auth_manager.log_user_activity(current_user.id, "alerts_marked_read")
        return MessageResponse(message="All alerts marked as read")

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Weather Integration (Mock for demo)
@app.get("/weather/{location}")
async def get_weather(location: str):
    """Get weather data for a location (mock implementation)"""
    # This is a mock implementation for the demo
    # In production, you would integrate with a real weather API
    mock_weather = {
        "location": location,
        "temperature": 22.5,
        "condition": "Partly Cloudy",
        "humidity": 65,
        "wind_speed": 12.5,
        "description": "Perfect weather for outdoor activities!"
    }
    return WeatherData(**mock_weather)

# Run the application
if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
