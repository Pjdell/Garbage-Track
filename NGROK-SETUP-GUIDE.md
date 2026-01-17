# Ngrok URL Setup & Update Guide

This guide explains how to get your ngrok URL and update all necessary files when it changes.

---
## Run these:
## npm run dev
## php -S localhost:8000
## 🔍 Step 1: Get Your Current Ngrok URL

### Method A: Using PowerShell
```powershell
curl http://localhost:4040/api/tunnels 2>$null | ConvertFrom-Json | Select-Object -ExpandProperty tunnels | Where-Object {$_.proto -eq "https"} | Select-Object -ExpandProperty public_url
```

### Method B: Using Browser
1. Open http://localhost:4040 in your browser
2. Look for the HTTPS URL (e.g., `https://xxxxx.ngrok-free.dev`)
3. Copy the URL

---

## 📝 Step 2: Update Files with New URL

Replace the old ngrok URL with your new one in these files:

### Files to Update:
1. **src/services/truckApi.js**
   - Find: `https://unlunar-nondissipatedly-carline.ngrok-free.dev`
   - Replace with: Your new ngrok URL

2. **truck.html**
   - Find: `https://unlunar-nondissipatedly-carline.ngrok-free.dev`
   - Replace with: Your new ngrok URL

3. **test-gps.html**
   - Find: `https://unlunar-nondissipatedly-carline.ngrok-free.dev`
   - Replace with: Your new ngrok URL

4. **api/send-truck-gps.html**
   - Find: `https://unlunar-nondissipatedly-carline.ngrok-free.dev`
   - Replace with: Your new ngrok URL

---

## 🚀 Step 3: Start Ngrok (if not running)

```powershell
# Navigate to your project folder
cd C:\Users\Peter.LAPTOP-GJB0UETS\garbage-track

# Start ngrok on port 8000 (where PHP is running)
ngrok http 8000
```

---

## ✅ Step 4: Test Everything

### 4.1 Test PHP Endpoint Locally
```powershell
# Test GET request
Invoke-WebRequest -Uri "http://localhost:8000/api/truck-location.php" -Method GET -UseBasicParsing

# Test POST request (send test GPS)
$body = @{ lat = 14.5764; lng = 121.0851 } | ConvertTo-Json
Invoke-WebRequest -Uri "http://localhost:8000/api/truck-location.php" -Method POST -Body $body -ContentType "application/json" -UseBasicParsing
```

### 4.2 Test Ngrok Endpoint
```powershell
# Replace YOUR_NGROK_URL with your actual ngrok URL
Invoke-WebRequest -Uri "YOUR_NGROK_URL/api/truck-location.php" -Method GET -UseBasicParsing -Headers @{"ngrok-skip-browser-warning"="true"}
```

### 4.3 Test Frontend
1. Make sure your React dev server is running (port 5173)
2. Open http://localhost:5173
3. Check if the truck marker appears on the map

### 4.4 Test GPS Sender Page
1. Visit your ngrok URL in browser first to accept the warning:
   ```
   YOUR_NGROK_URL/api/truck-location.php
   ```
2. Then open the GPS sender:
   ```
   YOUR_NGROK_URL/api/send-truck-gps.html
   ```
3. Click "Send My Location"
4. Refresh your React app to see the updated truck position

---

## 📱 Share with Friend

Send your friend this link:
```
YOUR_NGROK_URL/api/send-truck-gps.html
```

**Important:** Tell them to:
1. First visit the API URL to accept ngrok warning
2. Enable location services on their device
3. Go outside or near a window for better GPS signal
4. Allow location permission when browser asks

---

## 🔄 Quick Start Checklist

- [ ] PHP server running on port 8000
- [ ] Ngrok running and tunneling to port 8000
- [ ] Got new ngrok URL from http://localhost:4040
- [ ] Updated all 4 files with new ngrok URL
- [ ] Tested PHP endpoint locally
- [ ] Tested ngrok endpoint
- [ ] React dev server running on port 5173
- [ ] Tested frontend displays truck marker
- [ ] Shared link with friend

---

## 🛠️ Troubleshooting

### "Failed to fetch" error
- Make sure you visited the ngrok URL in browser first to accept warning
- Check CORS headers are enabled in PHP
- Verify ngrok is running: http://localhost:4040

### "Location information unavailable"
- Enable Location Services on the device
- Go outside for better GPS signal
- Check browser has location permission
- Test Google Maps to verify GPS works on device

### Truck marker not showing
- Open browser console (F12) to check for errors
- Verify GPS data was saved: `Get-Content api/truck.txt`
- Hard refresh browser: Ctrl+Shift+R
- Wait 30 seconds for auto-refresh

### Ngrok URL changed
- Get new URL from http://localhost:4040
- Update all 4 files listed in Step 2
- Share new link with friend

---

## 💡 Tips

- **Paid Ngrok**: Consider upgrading to avoid URL changes
- **Keep terminals open**: Don't close PHP, ngrok, or React dev server
- **File backups**: Keep a backup of working configurations
- **Testing**: Always test locally before sharing with others

---

## 📊 Current Setup

**Services Running:**
- PHP Server: http://localhost:8000
- React Dev: http://localhost:5173
- Ngrok Tunnel: http://localhost:4040 (dashboard)

**Files Location:**
- GPS Data: `api/truck.txt`
- GPS Sender: `api/send-truck-gps.html`
- API Endpoint: `api/truck-location.php`

---

**Last Updated:** December 30, 2025
