# 📧 Supabase OTP Email Configuration

## 🎯 Overview

Your Nimbus application now uses **OTP (One-Time Password)** email verification instead of email links. This provides a smoother user experience while maintaining security.

## ⚙️ Supabase Dashboard Configuration

### Step 1: Enable OTP Email Verification

1. **Go to Supabase Dashboard** → Your Project → Authentication → Settings
2. **Find "Email Confirmation"** section
3. **Enable** "Enable email confirmations"
4. **Set Confirmation Method** to "OTP" (instead of "Link")

### Step 2: Configure Email Templates (Optional)

1. **Go to** Authentication → Email Templates
2. **Select** "Confirm signup" template
3. **Customize** the email template to include the OTP code
4. **Use** the variable `{{ .Token }}` to display the 6-digit code

### Step 3: Test Configuration

1. **Create a test account** using your Nimbus app
2. **Check your email** for the 6-digit verification code
3. **Enter the code** in the OTP verification screen
4. **Verify** successful login and redirect to dashboard

## 🔧 How OTP Works in Nimbus

### User Flow:
1. **Sign Up** → User enters email and password
2. **OTP Sent** → 6-digit code sent to user's email
3. **Verification Screen** → User enters the 6-digit code
4. **Auto-Verify** → Code is automatically verified when 6 digits are entered
5. **Dashboard** → User is redirected to home.html

### Features:
- ✅ **Auto-Submit**: Automatically verifies when 6 digits are entered
- ✅ **Resend Code**: Users can request a new code if needed
- ✅ **Input Validation**: Only accepts numeric input
- ✅ **Error Handling**: Clear error messages for invalid codes
- ✅ **Responsive Design**: Works on all devices

## 📱 Email Template Example

```html
<h2>Welcome to Nimbus!</h2>
<p>Your verification code is:</p>
<h1 style="font-size: 2rem; color: #00bfff; text-align: center; letter-spacing: 0.5rem;">
  {{ .Token }}
</h1>
<p>This code will expire in 10 minutes.</p>
<p>If you didn't create an account, please ignore this email.</p>
```

## 🛠 Troubleshooting

### Common Issues:

**1. OTP Not Received**
- Check spam/junk folder
- Verify email address is correct
- Use "Resend Code" button
- Check Supabase email quota

**2. Invalid Code Error**
- Ensure code is exactly 6 digits
- Check if code has expired (usually 10 minutes)
- Request a new code

**3. Verification Fails**
- Check internet connection
- Verify Supabase configuration
- Check browser console for errors

### Debug Steps:

1. **Check Supabase Logs**:
   - Go to Supabase Dashboard → Logs
   - Look for authentication events

2. **Test Email Delivery**:
   - Send test email from Supabase Dashboard
   - Verify SMTP configuration

3. **Browser Console**:
   - Open browser developer tools
   - Check for JavaScript errors

## 🔐 Security Features

- **Time-Limited**: OTP codes expire after 10 minutes
- **Single Use**: Each code can only be used once
- **Rate Limited**: Prevents spam/abuse
- **Secure Transmission**: Codes sent via encrypted email

## 🎮 Testing with Demo User

If you want to skip OTP verification for testing:

1. **Use Demo User Creator**: `create-demo-user.html`
2. **Pre-confirmed Email**: Demo user has email already verified
3. **Immediate Access**: No OTP verification required

**Demo Credentials**:
- Email: `demo@nimbus.dev`
- Password: `demo123456`

## 📋 Next Steps

1. **Configure Supabase** settings as described above
2. **Test the OTP flow** with a real email address
3. **Customize email template** to match your branding
4. **Monitor email delivery** and user feedback

Your Nimbus application now provides a modern, secure, and user-friendly email verification experience! 🌟
