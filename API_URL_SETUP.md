# API URL Configuration for Tailorix

## Overview
This guide explains how to switch between localhost and production API URLs for testing Google OAuth and other features.

## Current Status
✅ **Frontend is now configured to use a centralized API configuration**
✅ **Easy switching between localhost and production URLs**
✅ **All Google OAuth endpoints updated to use the configuration**

## How to Switch API URLs

### Option 1: Use the Switch Script (Recommended)

1. **Switch to localhost for testing:**
   ```bash
   cd Tailorix
   node switch-api-url.js localhost
   ```

2. **Switch to production for deployment:**
   ```bash
   cd Tailorix
   node switch-api-url.js production
   ```

### Option 2: Manual Configuration

Edit `src/config/api.js` and change the `BASE_URL`:

```javascript
// For localhost testing:
BASE_URL: "http://localhost:5000"

// For production:
BASE_URL: "https://dashboard.tailorix.in"
```

## What Was Updated

### 1. Created API Configuration File
- **File:** `src/config/api.js`
- **Purpose:** Centralized API URL management
- **Benefits:** Easy switching, consistent URLs, maintainable code

### 2. Updated Components
- **EmailVerificationModal.jsx** - Google OAuth button and all auth endpoints
- **CompleteProfile.jsx** - Profile completion endpoint
- **All API calls now use the configuration**

### 3. Created Switch Script
- **File:** `switch-api-url.js`
- **Purpose:** Automatically switch between localhost and production
- **Usage:** Simple command line tool

## Testing Google OAuth Locally

1. **Switch to localhost:**
   ```bash
   node switch-api-url.js localhost
   ```

2. **Start your backend server:**
   ```bash
   cd backend
   npm run dev
   ```

3. **Start your frontend:**
   ```bash
   cd Tailorix
   npm run dev
   ```

4. **Test Google OAuth:**
   - Click "Continue with Google" in login modal
   - Should redirect to `http://localhost:5000/api/auth/google`

## Production Deployment

1. **Switch to production:**
   ```bash
   node switch-api-url.js production
   ```

2. **Deploy your code**
3. **Google OAuth will use production URLs**

## API Endpoints Now Using Configuration

### Auth Endpoints
- ✅ Login: `/api/auth/login`
- ✅ Register: `/api/auth/register`
- ✅ Google OAuth: `/api/auth/google`
- ✅ Verify OTP: `/api/auth/verify-otp`
- ✅ Resend OTP: `/api/auth/resend-otp`
- ✅ Forgot Password: `/api/auth/forgot-password`
- ✅ Reset Password: `/api/auth/reset-password`
- ✅ Profile: `/api/auth/profile`
- ✅ Complete Google Profile: `/api/auth/complete-google-profile`

### Other Endpoints
- Contact, Tailors, Favorites, Bookings, Payment, etc.

## Benefits of This Approach

1. **Easy Testing:** One command to switch between environments
2. **Consistent URLs:** All components use the same base URL
3. **Maintainable:** Change URLs in one place
4. **No Hardcoded URLs:** All API calls go through configuration
5. **Production Ready:** Easy deployment workflow

## Troubleshooting

### Issue: "Module not found" error
- Make sure you're in the `Tailorix` directory when running the switch script
- Check that `src/config/api.js` exists

### Issue: API calls still going to wrong URL
- Clear browser cache
- Restart your frontend development server
- Verify the configuration file was updated

### Issue: Google OAuth redirect error
- Check that your backend is running on the correct port
- Verify the redirect URI in Google OAuth console matches your current setup

## Next Steps

1. **Test locally first** - Switch to localhost and test Google OAuth
2. **Verify all endpoints work** - Test login, register, and other features
3. **Switch to production** - When ready to deploy
4. **Update Google OAuth console** - Ensure redirect URIs match your production domain

## Support

If you encounter issues:
1. Check the configuration file is correct
2. Verify your backend server is running
3. Check browser console for errors
4. Ensure all imports are working correctly

