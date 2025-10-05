"""
Authentication utilities for Cyberpunk Event Planner
"""
import os
from datetime import datetime, timezone
from fastapi import HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

# Supabase configuration
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_ANON_KEY = os.getenv("SUPABASE_ANON_KEY")
SUPABASE_SERVICE_ROLE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY")
SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = os.getenv("ALGORITHM", "HS256")

if not SUPABASE_URL or not SUPABASE_ANON_KEY:
    raise ValueError("Missing Supabase configuration. Check your .env file.")

# Create Supabase clients
supabase: Client = create_client(SUPABASE_URL, SUPABASE_ANON_KEY)
supabase_admin: Client = create_client(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

# Security
security = HTTPBearer()

class AuthManager:
    def __init__(self):
        self.supabase = supabase
        self.supabase_admin = supabase_admin

    async def sign_up(self, email: str, password: str, full_name: str = None):
        """Register a new user"""
        try:
            # Create user with Supabase Auth
            response = self.supabase.auth.sign_up({
                "email": email,
                "password": password,
                "options": {
                    "data": {
                        "full_name": full_name
                    }
                }
            })
            
            if response.user:
                # Log activity
                await self.log_user_activity(response.user.id, "signup", {"email": email})
                return response
            else:
                raise HTTPException(
                    status_code=400,
                    detail="Failed to create user account"
                )
                
        except Exception as e:
            raise HTTPException(
                status_code=400,
                detail=f"Registration failed: {str(e)}"
            )

    async def sign_in(self, email: str, password: str):
        """Authenticate user"""
        try:
            response = self.supabase.auth.sign_in_with_password({
                "email": email,
                "password": password
            })
            
            if response.user:
                # Update last login
                await self.update_last_login(response.user.id)
                # Log activity
                await self.log_user_activity(response.user.id, "login", {"email": email})
                return response
            else:
                raise HTTPException(
                    status_code=401,
                    detail="Invalid credentials"
                )
                
        except Exception as e:
            raise HTTPException(
                status_code=401,
                detail=f"Authentication failed: {str(e)}"
            )

    async def get_current_user(self, credentials: HTTPAuthorizationCredentials = Depends(security)):
        """Get current authenticated user"""
        try:
            token = credentials.credentials
            
            # Verify token with Supabase
            response = self.supabase.auth.get_user(token)
            
            if response.user:
                return response.user
            else:
                raise HTTPException(
                    status_code=401,
                    detail="Invalid authentication token"
                )
                
        except Exception as e:
            raise HTTPException(
                status_code=401,
                detail=f"Authentication failed: {str(e)}"
            )

    async def get_user_profile(self, user_id: str):
        """Get user profile from database"""
        try:
            response = self.supabase.table("user_profiles").select("*").eq("id", user_id).execute()
            
            if response.data:
                return response.data[0]
            else:
                # Create profile if it doesn't exist
                return await self.create_user_profile(user_id)
                
        except Exception as e:
            raise HTTPException(
                status_code=500,
                detail=f"Failed to fetch user profile: {str(e)}"
            )

    async def create_user_profile(self, user_id: str, email: str = None, full_name: str = None):
        """Create user profile"""
        try:
            profile_data = {
                "id": user_id,
                "email": email,
                "full_name": full_name,
                "total_events": 0,
                "total_alerts": 0,
                "last_login": datetime.now(timezone.utc).isoformat()
            }
            
            response = self.supabase.table("user_profiles").insert(profile_data).execute()
            
            if response.data:
                return response.data[0]
            else:
                raise Exception("Failed to create profile")
                
        except Exception as e:
            raise HTTPException(
                status_code=500,
                detail=f"Failed to create user profile: {str(e)}"
            )

    async def update_last_login(self, user_id: str):
        """Update user's last login timestamp"""
        try:
            self.supabase.table("user_profiles").update({
                "last_login": datetime.now(timezone.utc).isoformat()
            }).eq("id", user_id).execute()
        except Exception:
            pass  # Non-critical operation

    async def log_user_activity(self, user_id: str, action: str, details: dict = None):
        """Log user activity"""
        try:
            activity_data = {
                "user_id": user_id,
                "action": action,
                "details": details or {},
                "created_at": datetime.now(timezone.utc).isoformat()
            }
            
            self.supabase.table("user_activity").insert(activity_data).execute()
        except Exception:
            pass  # Non-critical operation

    async def sign_out(self, user_id: str):
        """Sign out user"""
        try:
            await self.log_user_activity(user_id, "logout")
            response = self.supabase.auth.sign_out()
            return response
        except Exception as e:
            raise HTTPException(
                status_code=500,
                detail=f"Sign out failed: {str(e)}"
            )

# Create global auth manager instance
auth_manager = AuthManager()

# Dependency for getting current user
async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    return await auth_manager.get_current_user(credentials)

# Dependency for getting current user profile
async def get_current_user_profile(user = Depends(get_current_user)):
    return await auth_manager.get_user_profile(user.id)
