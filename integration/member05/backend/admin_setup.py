#!/usr/bin/env python3
"""
Admin setup script for Nimbus
Uses service role key to bypass RLS for testing setup
"""

import os
import asyncio
from datetime import datetime, timedelta
from supabase import create_client, Client
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Supabase configuration with SERVICE ROLE KEY
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_SERVICE_ROLE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY")

if not SUPABASE_URL or not SUPABASE_SERVICE_ROLE_KEY:
    print("❌ Error: Missing Supabase configuration")
    print("Make sure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set in .env")
    exit(1)

# Create admin client (bypasses RLS)
supabase_admin: Client = create_client(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

async def create_test_user(email: str = "test@nimbus.dev", password: str = "testpass123"):
    """Create a test user using admin privileges"""
    print(f"🔧 Creating test user: {email}")
    
    try:
        # Create user with admin client
        response = supabase_admin.auth.admin.create_user({
            "email": email,
            "password": password,
            "email_confirm": True,
            "user_metadata": {
                "full_name": "Test User"
            }
        })
        
        if response.user:
            print(f"✅ Test user created successfully!")
            print(f"   User ID: {response.user.id}")
            print(f"   Email: {response.user.email}")
            return response.user.id
        else:
            print("❌ Failed to create user")
            return None
            
    except Exception as e:
        print(f"❌ Error creating user: {e}")
        return None

def setup_sample_data(user_id: str):
    """Setup sample data for the test user"""
    print(f"📊 Setting up sample data for user: {user_id}")
    
    try:
        # Insert user preferences
        preferences_data = [
            {"user_id": user_id, "activity_type": "hiking", "enabled": True},
            {"user_id": user_id, "activity_type": "concerts", "enabled": True},
            {"user_id": user_id, "activity_type": "fishing", "enabled": True},
            {"user_id": user_id, "activity_type": "sports", "enabled": True},
            {"user_id": user_id, "activity_type": "festivals", "enabled": True},
            {"user_id": user_id, "activity_type": "workshops", "enabled": True},
            {"user_id": user_id, "activity_type": "gaming", "enabled": True},
            {"user_id": user_id, "activity_type": "networking", "enabled": False}
        ]
        
        pref_response = supabase_admin.table("user_preferences").insert(preferences_data).execute()
        print(f"✅ Created {len(preferences_data)} user preferences")
        
        # Insert sample events
        event_date_1 = datetime.now() + timedelta(days=7)
        event_date_2 = datetime.now() + timedelta(days=14)
        event_date_3 = datetime.now() + timedelta(days=3)
        
        events_data = [
            {
                "title": "Cyberpunk Music Festival",
                "description": "An immersive electronic music experience with neon lights and futuristic vibes",
                "location": "Neo Tokyo Arena, Downtown",
                "event_date": event_date_1.isoformat(),
                "created_by": user_id,
                "activity_type": "concerts",
                "max_attendees": 500,
                "weather_dependent": False
            },
            {
                "title": "Mountain Hiking Adventure",
                "description": "Explore the scenic mountain trails with experienced guides",
                "location": "Blue Ridge Mountains",
                "event_date": event_date_2.isoformat(),
                "created_by": user_id,
                "activity_type": "hiking",
                "max_attendees": 20,
                "weather_dependent": True
            },
            {
                "title": "Tech Workshop: AI & Future",
                "description": "Learn about artificial intelligence and its impact on society",
                "location": "Innovation Hub, Tech District",
                "event_date": event_date_3.isoformat(),
                "created_by": user_id,
                "activity_type": "workshops",
                "max_attendees": 50,
                "weather_dependent": False
            }
        ]
        
        events_response = supabase_admin.table("events").insert(events_data).execute()
        created_events = events_response.data
        print(f"✅ Created {len(created_events)} sample events")
        
        # Insert sample alerts
        alerts_data = [
            {
                "user_id": user_id,
                "title": "Weather Alert",
                "message": "Rain expected for your hiking event. Consider bringing waterproof gear.",
                "alert_type": "weather",
                "severity": "medium",
                "event_id": created_events[1]["id"] if len(created_events) > 1 else None
            },
            {
                "user_id": user_id,
                "title": "Event Reminder",
                "message": "Your Tech Workshop starts in 24 hours. Don't forget to bring your laptop!",
                "alert_type": "reminder",
                "severity": "low",
                "event_id": created_events[2]["id"] if len(created_events) > 2 else None
            },
            {
                "user_id": user_id,
                "title": "New Recommendation",
                "message": "Based on your interests, we found a new cyberpunk art exhibition you might like.",
                "alert_type": "recommendation",
                "severity": "low",
                "event_id": None
            }
        ]
        
        alerts_response = supabase_admin.table("alerts").insert(alerts_data).execute()
        print(f"✅ Created {len(alerts_data)} sample alerts")
        
        # Save some events for the user
        if created_events:
            saved_events_data = [
                {"user_id": user_id, "event_id": created_events[0]["id"]},
                {"user_id": user_id, "event_id": created_events[1]["id"]} if len(created_events) > 1 else None
            ]
            saved_events_data = [item for item in saved_events_data if item is not None]
            
            saved_response = supabase_admin.table("saved_events").insert(saved_events_data).execute()
            print(f"✅ Saved {len(saved_events_data)} events for user")
        
        # Insert activity log
        activity_data = [
            {
                "user_id": user_id,
                "action": "signup",
                "details": {"source": "admin_script", "timestamp": datetime.now().isoformat()}
            },
            {
                "user_id": user_id,
                "action": "preferences_updated",
                "details": {"preferences_count": len(preferences_data), "timestamp": datetime.now().isoformat()}
            },
            {
                "user_id": user_id,
                "action": "event_created",
                "details": {"event_title": "Cyberpunk Music Festival", "timestamp": datetime.now().isoformat()}
            }
        ]
        
        activity_response = supabase_admin.table("user_activity").insert(activity_data).execute()
        print(f"✅ Created {len(activity_data)} activity log entries")
        
        return True
        
    except Exception as e:
        print(f"❌ Error setting up sample data: {e}")
        return False

def verify_setup(user_id: str):
    """Verify that all test data was created correctly"""
    print(f"🔍 Verifying setup for user: {user_id}")
    
    try:
        # Check user profile
        profile_response = supabase_admin.table("user_profiles").select("*").eq("id", user_id).execute()
        profile_count = len(profile_response.data)
        
        # Check preferences
        pref_response = supabase_admin.table("user_preferences").select("*").eq("user_id", user_id).execute()
        pref_count = len(pref_response.data)
        
        # Check events
        events_response = supabase_admin.table("events").select("*").eq("created_by", user_id).execute()
        events_count = len(events_response.data)
        
        # Check alerts
        alerts_response = supabase_admin.table("alerts").select("*").eq("user_id", user_id).execute()
        alerts_count = len(alerts_response.data)
        
        # Check saved events
        saved_response = supabase_admin.table("saved_events").select("*").eq("user_id", user_id).execute()
        saved_count = len(saved_response.data)
        
        # Check activity
        activity_response = supabase_admin.table("user_activity").select("*").eq("user_id", user_id).execute()
        activity_count = len(activity_response.data)
        
        print(f"\n📊 Verification Results:")
        print(f"   User Profile: {profile_count} (should be 1)")
        print(f"   Preferences: {pref_count} (should be 8)")
        print(f"   Events: {events_count} (should be 3)")
        print(f"   Alerts: {alerts_count} (should be 3)")
        print(f"   Saved Events: {saved_count} (should be 2)")
        print(f"   Activity Log: {activity_count} (should be 3)")
        
        success = all([
            profile_count == 1,
            pref_count == 8,
            events_count == 3,
            alerts_count == 3,
            saved_count == 2,
            activity_count == 3
        ])
        
        if success:
            print(f"\n✅ Setup verification successful!")
            print(f"🎮 Test user ready for Nimbus application testing")
        else:
            print(f"\n⚠️  Some data may be missing. Check the counts above.")
            
        return success
        
    except Exception as e:
        print(f"❌ Error during verification: {e}")
        return False

async def main():
    """Main setup function"""
    print("🚀 Nimbus Admin Setup Script")
    print("=" * 50)
    print("⚠️  Using SERVICE ROLE KEY - bypasses RLS")
    print("   Only use this for development/testing!")
    print()
    
    # Create test user
    user_id = await create_test_user()
    if not user_id:
        print("❌ Failed to create test user. Exiting.")
        return
    
    print()
    
    # Setup sample data
    if setup_sample_data(user_id):
        print()
        
        # Verify setup
        if verify_setup(user_id):
            print(f"\n🎉 Admin setup complete!")
            print(f"\n📋 Test User Credentials:")
            print(f"   Email: test@nimbus.dev")
            print(f"   Password: testpass123")
            print(f"   User ID: {user_id}")
            print(f"\n🌐 You can now test the Nimbus application with these credentials!")
        else:
            print(f"\n⚠️  Setup completed but verification found issues.")
    else:
        print(f"\n❌ Failed to setup sample data.")

if __name__ == "__main__":
    asyncio.run(main())
