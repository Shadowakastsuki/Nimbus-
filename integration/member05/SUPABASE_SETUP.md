# 🚀 Supabase Setup Guide for Cyberpunk Event Planner

## Step 1: Create Supabase Project

1. **Go to Supabase**: https://supabase.com/
2. **Sign up/Login** with your account
3. **Create New Project**:
   - Project Name: `cyberpunk-event-planner`
   - Database Password: Choose a strong password (save it!)
   - Region: Choose closest to your location
   - Click "Create new project"

## Step 2: Get Your API Keys

1. **Go to Project Settings** (gear icon in sidebar)
2. **Click "API"** in the left menu
3. **Copy these values**:
   - `Project URL` (looks like: https://xxxxx.supabase.co)
   - `anon public` key (starts with: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...)
   - `service_role` key (starts with: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...)

## Step 3: Configure Environment Variables

1. **Copy the example file**:
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` file** with your Supabase credentials:
   ```env
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_ANON_KEY=your_anon_key_here
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
   SECRET_KEY=your_random_secret_key_here
   ```

## Step 4: Set Up Database Schema

1. **Go to SQL Editor** in your Supabase dashboard
2. **Copy the entire content** from `supabase_schema.sql`
3. **Paste and run** the SQL commands
4. **Verify tables created**:
   - Go to "Table Editor"
   - You should see: `user_profiles`, `user_preferences`, `events`, `saved_events`, `alerts`, `user_activity`

### 🔒 Security Best Practice
**Important**: Supabase automatically manages JWT secrets for authentication. Never manually set `app.jwt_secret` in the database - this is handled automatically by Supabase's Auth system.

## Step 5: Add Test Data (Optional)

1. **Create a test user first**:
   - Open the Nimbus application (`nimbus.html`)
   - Click "Get Started" and sign up with a test email
   - Verify your email if required

2. **Get the user ID**:
   - Go to Supabase Dashboard > Authentication > Users
   - Copy the UUID of your test user

3. **Run test data script**:
   - Open `test-data-setup.sql`
   - Replace `YOUR_USER_ID_HERE` with your actual user UUID
   - Run the modified script in Supabase SQL Editor

This will create sample events, preferences, alerts, and activity data for testing.

### 🔒 RLS (Row Level Security) Considerations

Supabase enables RLS on `auth.users` and other tables, which can block admin operations:

**Problem**: Scripts may fail with "permission denied" errors
**Solution**: Use the SERVICE ROLE KEY for admin operations

#### Option A: Admin Test Setup Tool (Recommended)
1. Open `admin-test-setup.html` in your browser
2. This tool uses the service role key to bypass RLS
3. Creates test users and sample data automatically
4. Safe for development/testing environments

#### Option B: Manual SQL with Service Role
1. Go to Supabase Dashboard → SQL Editor
2. Ensure you're using service role permissions
3. Run admin queries that bypass RLS

**⚠️ Security Warning**: Never expose service role keys in production or client-side code!

## Step 5: Configure Authentication

1. **Go to Authentication** in Supabase dashboard
2. **Click "Settings"**
3. **Configure Email Auth**:
   - Enable "Enable email confirmations" (optional for demo)
   - Set "Site URL": `http://localhost:3000`
   - Add "Redirect URLs": `http://localhost:3000/auth/callback`

## Step 6: Test Database Connection

1. **Go to API Docs** in Supabase
2. **Test a simple query**:
   ```bash
   curl -X GET 'https://your-project.supabase.co/rest/v1/user_profiles' \
   -H "apikey: your-anon-key" \
   -H "Authorization: Bearer your-anon-key"
   ```

## Step 7: Sample Data (Optional)

Run this in SQL Editor to add sample events:

```sql
-- Insert sample events
INSERT INTO public.events (title, description, event_date, location, activity_type, weather_condition, temperature) VALUES
('Neon Night Hike', 'Cyberpunk-themed night hiking with LED lights', '2025-10-05 19:00:00+00', 'Digital Canyon Trail', 'hiking', 'Clear', 18.5),
('Synthwave Concert', 'Electronic music festival in the city', '2025-10-07 20:00:00+00', 'Neo Tokyo Arena', 'concerts', 'Partly Cloudy', 22.0),
('Virtual Fishing Tournament', 'AR-enhanced fishing competition', '2025-10-10 06:00:00+00', 'Cyber Lake', 'fishing', 'Sunny', 16.0);

-- Insert sample alerts
INSERT INTO public.alerts (user_id, title, message, alert_type, severity) VALUES
('00000000-0000-0000-0000-000000000000', 'Weather Alert', 'Perfect conditions for your saved hiking event tomorrow!', 'weather', 'info'),
('00000000-0000-0000-0000-000000000000', 'New Event', 'A new synthwave concert matches your preferences', 'event', 'info');
```

## 🔧 Troubleshooting

### Common Issues:

1. **"relation does not exist" error**:
   - Make sure you ran the schema SQL completely
   - Check if RLS policies are enabled

2. **Authentication errors**:
   - Verify your API keys are correct
   - Check if the Site URL matches your development server

3. **Permission denied**:
   - Ensure RLS policies are set up correctly
   - Check if user is authenticated

### Useful Supabase Commands:

```sql
-- Check if tables exist
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';

-- Check RLS policies
SELECT * FROM pg_policies WHERE schemaname = 'public';

-- Reset a table (careful!)
TRUNCATE public.events RESTART IDENTITY CASCADE;
```

## 🎯 Next Steps

After completing this setup:
1. ✅ Your database is ready
2. ✅ Authentication is configured  
3. ✅ API keys are set
4. 🚀 Ready to build the backend API!

---

**Need Help?** 
- Supabase Docs: https://supabase.com/docs
- Discord: https://discord.supabase.com/
