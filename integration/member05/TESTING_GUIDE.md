# 🧪 Testing Guide - Cyberpunk Event Planner

## Pre-Testing Setup

### 1. Environment Setup
```bash
# Install dependencies
npm install
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your Supabase credentials
```

### 2. Database Setup
1. Create Supabase project
2. Run the SQL schema from `supabase_schema.sql`
3. Verify all tables are created
4. Update `.env` with your Supabase credentials

### 3. Start Development Servers
```bash
# Terminal 1 - Backend
cd backend
uvicorn main:app --reload --port 8000

# Terminal 2 - Frontend
npm start
```

## Testing Checklist

### ✅ Authentication Flow
- [ ] **Sign Up**
  - Navigate to signup page
  - Create account with valid email/password
  - Verify account creation in Supabase
  - Check onboarding tutorial appears

- [ ] **Login**
  - Login with created credentials
  - Verify redirect to profile page
  - Check token storage in localStorage

- [ ] **Logout**
  - Click logout button
  - Verify redirect to login page
  - Check token removal

### ✅ Onboarding Tutorial
- [ ] **Step 1: Welcome**
  - Verify welcome message displays
  - Check cyberpunk styling
  - Test "Next" button

- [ ] **Step 2: Preferences**
  - Select multiple activity preferences
  - Verify checkboxes work
  - Test preference saving

- [ ] **Step 3: Features**
  - Review feature explanations
  - Check all icons and descriptions

- [ ] **Step 4: Completion**
  - Complete onboarding
  - Verify redirect to profile
  - Check preferences saved in database

### ✅ Profile Page
- [ ] **User Information**
  - Verify user details display correctly
  - Check personalized greeting
  - Test motivational messages

- [ ] **User Stats**
  - Verify stats cards display
  - Check event counts
  - Test alert counts

- [ ] **Preferences Panel**
  - View current preferences
  - Toggle activity preferences
  - Enable/disable notifications
  - Verify updates save to database

- [ ] **Saved Events**
  - View saved events list
  - Test filter options (all/upcoming/past)
  - Test sort options
  - Remove events from favorites

- [ ] **Alerts Panel**
  - View recent alerts
  - Mark alerts as read
  - Test "Mark All Read" functionality

- [ ] **Personalized Insights**
  - Verify insights display
  - Check different insight types
  - Test AI recommendations

### ✅ Events Page
- [ ] **Event Discovery**
  - View all events
  - Test search functionality
  - Filter by activity type
  - Verify event cards display correctly

- [ ] **Event Interaction**
  - Save/unsave events (star button)
  - Verify saved status updates
  - Check weather information display

- [ ] **Event Creation**
  - Open create event modal
  - Fill all required fields
  - Test form validation
  - Create event successfully
  - Verify event appears in list

- [ ] **Event Filtering**
  - Test activity type filter
  - Test search by title/description/location
  - Verify results update correctly

### ✅ Cyberpunk UI/UX
- [ ] **Visual Design**
  - Verify dark theme (#1a1a2e background)
  - Check neon blue accents (#00bfff)
  - Test glow effects on hover
  - Verify futuristic fonts (Orbitron/Rajdhani)

- [ ] **Animations**
  - Test fade-in animations
  - Check glow pulse effects
  - Verify hover transitions
  - Test loading spinners

- [ ] **Responsive Design**
  - Test on mobile devices
  - Verify tablet layout
  - Check desktop experience
  - Test navigation menu collapse

### ✅ API Integration
- [ ] **Backend Connectivity**
  - Verify API endpoints respond
  - Test authentication headers
  - Check error handling
  - Test CORS configuration

- [ ] **Data Persistence**
  - Create data and refresh page
  - Verify data persists
  - Test real-time updates
  - Check database consistency

### ✅ Error Handling
- [ ] **Network Errors**
  - Disconnect internet
  - Verify error messages display
  - Test retry functionality

- [ ] **Validation Errors**
  - Submit forms with invalid data
  - Check error messages
  - Verify form validation

- [ ] **Authentication Errors**
  - Test with invalid tokens
  - Verify logout on auth failure
  - Check redirect behavior

## Demo Preparation

### 1. Sample Data Setup
```sql
-- Run in Supabase SQL Editor to create demo data
INSERT INTO public.events (title, description, event_date, location, activity_type, weather_condition, temperature) VALUES
('Neon Night Hike', 'Cyberpunk-themed night hiking with LED lights', '2025-10-05 19:00:00+00', 'Digital Canyon Trail', 'hiking', 'Clear', 18.5),
('Synthwave Concert', 'Electronic music festival in the city', '2025-10-07 20:00:00+00', 'Neo Tokyo Arena', 'concerts', 'Partly Cloudy', 22.0),
('Virtual Fishing Tournament', 'AR-enhanced fishing competition', '2025-10-10 06:00:00+00', 'Cyber Lake', 'fishing', 'Sunny', 16.0),
('Holographic Sports Match', 'Futuristic sports with holographic elements', '2025-10-12 15:00:00+00', 'Quantum Stadium', 'sports', 'Clear', 20.0),
('Digital Art Festival', 'Showcase of cyberpunk digital art', '2025-10-15 18:00:00+00', 'Neon Gallery District', 'festivals', 'Cloudy', 19.0);
```

### 2. Demo Script
1. **Introduction (2 min)**
   - Show login page with cyberpunk theme
   - Create new account
   - Demonstrate onboarding flow

2. **Profile Features (3 min)**
   - Show personalized dashboard
   - Demonstrate preference management
   - Show stats and insights

3. **Event Management (3 min)**
   - Browse events with filters
   - Save/unsave events
   - Create new event
   - Show weather integration

4. **Personalization (2 min)**
   - Show preference-based filtering
   - Demonstrate alerts system
   - Show personalized insights

### 3. Performance Optimization
- [ ] Optimize image loading
- [ ] Minimize bundle size
- [ ] Test loading times
- [ ] Verify smooth animations

### 4. Browser Compatibility
- [ ] Test in Chrome
- [ ] Test in Firefox
- [ ] Test in Safari
- [ ] Test in Edge

## Troubleshooting

### Common Issues

1. **Supabase Connection Errors**
   - Check API keys in .env
   - Verify Supabase project is active
   - Check RLS policies

2. **CORS Errors**
   - Verify allowed origins in FastAPI
   - Check Supabase CORS settings

3. **Authentication Issues**
   - Clear localStorage
   - Check token expiration
   - Verify Supabase auth settings

4. **Styling Issues**
   - Check CSS imports
   - Verify CSS variables
   - Test browser compatibility

### Debug Commands
```bash
# Check backend logs
uvicorn main:app --reload --log-level debug

# Check frontend console
# Open browser dev tools and check console

# Test API endpoints
curl -X GET http://localhost:8000/health

# Check database
# Use Supabase dashboard to verify data
```

## Success Criteria

✅ **Functional Requirements**
- User can sign up, login, logout
- Onboarding tutorial works
- Profile page shows all data
- Events can be created, saved, filtered
- Preferences can be managed
- Alerts system works

✅ **Technical Requirements**
- Cyberpunk theme implemented
- Responsive design works
- API integration functional
- Database operations work
- Error handling implemented

✅ **Demo Ready**
- Sample data loaded
- All features working
- Performance optimized
- Demo script prepared

---

**Ready for Hackathon Demo! 🚀⚡**
