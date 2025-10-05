-- Test Data Setup for Nimbus
-- Run this AFTER creating your first user through the application

-- Instructions:
-- 1. First, create a user account through the Nimbus application (nimbus.html)
-- 2. Go to Supabase Dashboard > Authentication > Users
-- 3. Copy the UUID of your test user
-- 4. Replace 'YOUR_USER_ID_HERE' below with the actual UUID
-- 5. Run this script in Supabase SQL Editor

-- Replace this with your actual user ID from auth.users table
-- Example: '550e8400-e29b-41d4-a716-446655440000'
\set user_id 'YOUR_USER_ID_HERE'

-- Insert sample user preferences
INSERT INTO public.user_preferences (user_id, activity_type, enabled) VALUES
    (:'user_id', 'hiking', true),
    (:'user_id', 'concerts', true),
    (:'user_id', 'fishing', true),
    (:'user_id', 'sports', true),
    (:'user_id', 'festivals', true),
    (:'user_id', 'workshops', true),
    (:'user_id', 'networking', false),
    (:'user_id', 'gaming', true)
ON CONFLICT (user_id, activity_type) DO NOTHING;

-- Insert sample events
INSERT INTO public.events (
    id, 
    title, 
    description, 
    location, 
    event_date, 
    created_by, 
    activity_type, 
    max_attendees, 
    weather_dependent
) VALUES
    (
        gen_random_uuid(),
        'Cyberpunk Music Festival',
        'An immersive electronic music experience with neon lights and futuristic vibes',
        'Neo Tokyo Arena, Downtown',
        NOW() + INTERVAL '7 days',
        :'user_id',
        'concerts',
        500,
        false
    ),
    (
        gen_random_uuid(),
        'Mountain Hiking Adventure',
        'Explore the scenic mountain trails with experienced guides',
        'Blue Ridge Mountains',
        NOW() + INTERVAL '14 days',
        :'user_id',
        'hiking',
        20,
        true
    ),
    (
        gen_random_uuid(),
        'Tech Workshop: AI & Future',
        'Learn about artificial intelligence and its impact on society',
        'Innovation Hub, Tech District',
        NOW() + INTERVAL '3 days',
        :'user_id',
        'workshops',
        50,
        false
    ),
    (
        gen_random_uuid(),
        'Gaming Tournament',
        'Competitive gaming event with prizes and live streaming',
        'Cyber Arena',
        NOW() + INTERVAL '10 days',
        :'user_id',
        'gaming',
        100,
        false
    )
ON CONFLICT (id) DO NOTHING;

-- Insert sample alerts
INSERT INTO public.alerts (
    id,
    user_id,
    title,
    message,
    alert_type,
    severity,
    event_id
) VALUES
    (
        gen_random_uuid(),
        :'user_id',
        'Weather Alert',
        'Rain expected for your hiking event. Consider bringing waterproof gear.',
        'weather',
        'medium',
        (SELECT id FROM public.events WHERE title = 'Mountain Hiking Adventure' AND created_by = :'user_id' LIMIT 1)
    ),
    (
        gen_random_uuid(),
        :'user_id',
        'Event Reminder',
        'Your Tech Workshop starts in 24 hours. Don''t forget to bring your laptop!',
        'reminder',
        'low',
        (SELECT id FROM public.events WHERE title = 'Tech Workshop: AI & Future' AND created_by = :'user_id' LIMIT 1)
    ),
    (
        gen_random_uuid(),
        :'user_id',
        'New Recommendation',
        'Based on your interests, we found a new cyberpunk art exhibition you might like.',
        'recommendation',
        'low',
        NULL
    )
ON CONFLICT (id) DO NOTHING;

-- Save some events for the user
INSERT INTO public.saved_events (user_id, event_id) 
SELECT 
    :'user_id',
    id
FROM public.events 
WHERE created_by = :'user_id' 
AND title IN ('Cyberpunk Music Festival', 'Gaming Tournament')
ON CONFLICT (user_id, event_id) DO NOTHING;

-- Insert sample activity log
INSERT INTO public.user_activity (
    id,
    user_id,
    action,
    details
) VALUES
    (
        gen_random_uuid(),
        :'user_id',
        'signup',
        '{"source": "web", "timestamp": "' || NOW() || '"}'::jsonb
    ),
    (
        gen_random_uuid(),
        :'user_id',
        'event_created',
        '{"event_title": "Cyberpunk Music Festival", "timestamp": "' || NOW() || '"}'::jsonb
    ),
    (
        gen_random_uuid(),
        :'user_id',
        'preferences_updated',
        '{"preferences_count": 8, "timestamp": "' || NOW() || '"}'::jsonb
    )
ON CONFLICT (id) DO NOTHING;

-- Verify the data was inserted
SELECT 'Test data setup complete!' as status;
SELECT 'User Preferences: ' || COUNT(*) as preferences_count FROM public.user_preferences WHERE user_id = :'user_id';
SELECT 'Events Created: ' || COUNT(*) as events_count FROM public.events WHERE created_by = :'user_id';
SELECT 'Alerts: ' || COUNT(*) as alerts_count FROM public.alerts WHERE user_id = :'user_id';
SELECT 'Saved Events: ' || COUNT(*) as saved_count FROM public.saved_events WHERE user_id = :'user_id';
SELECT 'Activity Log: ' || COUNT(*) as activity_count FROM public.user_activity WHERE user_id = :'user_id';
