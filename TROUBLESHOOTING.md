# Troubleshooting Guide

## Admin Dashboard Shows Blank/Empty Screen

### Step 1: Check Browser Console
1. Open your browser's Developer Tools (F12)
2. Go to the **Console** tab
3. Look for any red error messages
4. Common errors:
   - `Failed to fetch` - Backend not running or CORS issue
   - `401 Unauthorized` - Token expired or invalid
   - `404 Not Found` - API endpoint doesn't exist
   - `Network Error` - Backend server not accessible

### Step 2: Check Network Tab
1. In Developer Tools, go to the **Network** tab
2. Refresh the page
3. Look for API calls to `/api/admin/*`
4. Check the status:
   - **200** = Success
   - **401** = Authentication failed
   - **403** = Forbidden (not admin)
   - **404** = Endpoint not found
   - **500** = Server error

### Step 3: Verify Backend is Running
```bash
# Check if backend is running
curl http://localhost:5000/api/health

# Should return: {"status":"OK","message":"Blood Link API is running"}
```

If not running:
```bash
cd backend
npm run dev
```

### Step 4: Verify Frontend API Configuration
Check `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 5: Check Authentication
1. Open browser console
2. Run: `localStorage.getItem('token')`
3. Should return a JWT token string
4. If `null`, you need to login again

### Step 6: Verify Admin User
Make sure you created the admin user:
```bash
cd backend
npm run create-admin
```

## Common Issues and Solutions

### Issue: "Failed to fetch" Error
**Solution:**
- Ensure backend is running on port 5000
- Check CORS settings in `backend/server.js`
- Verify `VITE_API_URL` in frontend `.env`

### Issue: "401 Unauthorized" Error
**Solution:**
- Token might be expired
- Logout and login again
- Check if JWT_SECRET is set in backend `.env`

### Issue: "403 Forbidden" Error
**Solution:**
- User role might not be 'admin'
- Verify user role in database
- Recreate admin user if needed

### Issue: Dashboard Shows "Loading..." Forever
**Solution:**
- Check backend logs for errors
- Verify MongoDB connection
- Check API endpoints are accessible

### Issue: Empty Tables (No Data)
**Solution:**
- This is normal if no users are registered yet
- Register some test users (Blood Bank, Hospital, Donor)
- The dashboard will show empty state messages

### Issue: Analytics Cards Not Showing
**Solution:**
- Analytics might fail if database is empty
- This is expected behavior
- Cards will appear once there's data

## Debug Steps

1. **Check Backend Logs:**
   ```bash
   cd backend
   npm run dev
   # Look for any error messages
   ```

2. **Test API Endpoints Manually:**
   ```bash
   # Get your token from browser localStorage
   TOKEN="your-jwt-token-here"
   
   # Test admin endpoints
   curl -H "Authorization: Bearer $TOKEN" http://localhost:5000/api/admin/bloodbanks
   curl -H "Authorization: Bearer $TOKEN" http://localhost:5000/api/admin/hospitals
   curl -H "Authorization: Bearer $TOKEN" http://localhost:5000/api/admin/analytics
   ```

3. **Check MongoDB Connection:**
   ```bash
   # Test MongoDB connection
   mongosh
   use blood-link
   db.users.find().pretty()
   ```

4. **Clear Browser Cache:**
   - Hard refresh: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)
   - Clear localStorage: Open console, run `localStorage.clear()`

## Still Not Working?

1. **Check all services are running:**
   - MongoDB: `mongod` or MongoDB Atlas connection
   - Backend: `cd backend && npm run dev`
   - Frontend: `cd frontend && npm run dev`

2. **Verify environment variables:**
   - Backend `.env` has correct `MONGODB_URI` and `JWT_SECRET`
   - Frontend `.env` has correct `VITE_API_URL`

3. **Check for port conflicts:**
   - Backend should be on port 5000
   - Frontend should be on port 5173
   - If ports are in use, change them in `.env` files

4. **Reinstall dependencies:**
   ```bash
   # Clean install
   rm -rf node_modules backend/node_modules frontend/node_modules
   npm run install-all
   ```

