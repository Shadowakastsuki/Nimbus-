# 🔐 Google OAuth Setup for Nimbus

## 🎯 Overview

Your Nimbus application now supports **Google OAuth** authentication, allowing users to sign in with their Google accounts for a seamless experience.

## ⚙️ Setup Instructions

### Step 1: Configure Google Cloud Console

1. **Go to Google Cloud Console**: https://console.cloud.google.com/
2. **Create or Select Project**: Create a new project or select existing one
3. **Enable Google+ API**:
   - Go to "APIs & Services" → "Library"
   - Search for "Google+ API" and enable it
4. **Create OAuth 2.0 Credentials**:
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth 2.0 Client IDs"
   - Choose "Web application"
   - Add authorized redirect URIs:
     ```
     https://ogjjhakrquzhgtbxonjr.supabase.co/auth/v1/callback
     ```

### Step 2: Configure Supabase

1. **Go to Supabase Dashboard** → Your Project → Authentication → Providers
2. **Find Google Provider** and enable it
3. **Add Google Credentials**:
   - **Client ID**: From Google Cloud Console
   - **Client Secret**: From Google Cloud Console
4. **Save Configuration**

### Step 3: Update Redirect URLs (if needed)

1. **In Supabase Dashboard** → Authentication → URL Configuration
2. **Add Site URL**: `http://localhost:3000` (for development)
3. **Add Redirect URLs**:
   ```
   http://localhost:3000/auth-callback.html
   https://yourdomain.com/auth-callback.html
   ```

## 🔧 For Development Testing

### Quick Setup for Local Testing:

1. **Use these test redirect URIs** in Google Cloud Console:
   ```
   http://localhost:8000/auth/callback
   http://127.0.0.1:8000/auth/callback
   https://ogjjhakrquzhgtbxonjr.supabase.co/auth/v1/callback
   ```

2. **Test the flow**:
   - Open `nimbus.html`
   - Click "Continue with Google"
   - Complete Google authentication
   - Should redirect to `home.html`

## 🎮 How It Works

### User Flow:
1. **Click Google Button** → User clicks "Continue with Google"
2. **Google Redirect** → Redirected to Google OAuth consent screen
3. **User Consent** → User approves app permissions
4. **Supabase Callback** → Google redirects back to Supabase
5. **Home Redirect** → User automatically redirected to `home.html`

### Features:
- ✅ **One-Click Sign In**: No password required
- ✅ **Automatic Account Creation**: Creates account if doesn't exist
- ✅ **Profile Information**: Gets name, email, avatar from Google
- ✅ **Secure Authentication**: Uses OAuth 2.0 standard
- ✅ **Mobile Friendly**: Works on all devices

## 🛠 Troubleshooting

### Common Issues:

**1. "Redirect URI Mismatch" Error**
- **Solution**: Add the exact redirect URI to Google Cloud Console
- **Check**: Supabase callback URL format
- **Format**: `https://[project-ref].supabase.co/auth/v1/callback`

**2. "OAuth Client Not Found"**
- **Solution**: Verify Client ID and Secret in Supabase
- **Check**: Copy-paste credentials correctly
- **Verify**: Google Cloud Console project is correct

**3. "Access Blocked" Error**
- **Solution**: Configure OAuth consent screen in Google Cloud
- **Add**: Your email as test user (for development)
- **Publish**: App for production use

**4. Redirect After Sign-In Fails**
- **Solution**: Check redirect URL configuration
- **Verify**: `home.html` exists and is accessible
- **Check**: Supabase URL configuration

### Debug Steps:

1. **Check Browser Console**: Look for JavaScript errors
2. **Verify Supabase Logs**: Check authentication events
3. **Test Redirect URLs**: Ensure all URLs are correctly configured
4. **Google Cloud Logs**: Check OAuth request logs

## 🔐 Security Considerations

### Best Practices:
- **Restrict Domains**: Only add necessary redirect URIs
- **Use HTTPS**: Always use HTTPS in production
- **Scope Minimal**: Only request necessary Google permissions
- **Monitor Usage**: Check Google Cloud Console for usage

### Current Permissions:
- **Email**: User's email address
- **Profile**: Basic profile information (name, picture)
- **OpenID**: Unique user identifier

## 📱 Mobile Considerations

### For Mobile Apps:
- **Deep Links**: Configure app deep link handling
- **Custom Schemes**: Use custom URL schemes for mobile
- **Fallback**: Provide email/password option

### For Web (Current Setup):
- **Responsive**: Works on mobile browsers
- **Touch Friendly**: Large buttons for easy tapping
- **Fast**: Quick authentication flow

## 🎯 Testing Checklist

### Before Going Live:
- [ ] Google OAuth credentials configured
- [ ] Supabase provider enabled
- [ ] Redirect URLs added to both platforms
- [ ] Test sign-in flow works
- [ ] Test sign-up flow works
- [ ] Test redirect to home page
- [ ] Test on mobile devices
- [ ] Verify user profile creation

### Test Scenarios:
1. **New User**: First-time Google sign-in
2. **Existing User**: Returning Google user
3. **Mixed Auth**: User with email/password tries Google
4. **Error Handling**: Invalid credentials, network issues

## 🚀 Production Deployment

### When Ready for Production:
1. **Verify OAuth Consent Screen**: Complete all required fields
2. **Add Production URLs**: Add your domain to redirect URIs
3. **Publish OAuth App**: Submit for Google review if needed
4. **Monitor Analytics**: Track sign-in success rates
5. **User Feedback**: Collect user experience feedback

## 📋 Quick Reference

### Google Cloud Console URLs:
- **Console**: https://console.cloud.google.com/
- **Credentials**: APIs & Services → Credentials
- **OAuth Consent**: APIs & Services → OAuth consent screen

### Supabase Configuration:
- **Path**: Authentication → Providers → Google
- **Required**: Client ID, Client Secret
- **Callback**: Auto-generated by Supabase

Your Nimbus application now supports modern Google OAuth authentication! 🌟
