# IP Connectivity Problem Solution

## Problem Summary
The mobile app is unable to connect to the backend server, showing "Network Error" for all connectivity tests.

## Root Cause Analysis
Based on the logs and testing, the issue is related to network connectivity between the mobile device and the backend server.

## Solution Steps

### 1. Ensure Server is Running
First, make sure the backend server is running:

```bash
node server.js
```

You should see output similar to:
```
Server running on port 3003
Server accessible at:
  - http://localhost:3003
  - http://127.0.0.1:3003
  - http://0.0.0.0:3003
Connected to MongoDB
```

### 2. Verify Server is Listening on Correct Interface
Check that the server is bound to all interfaces (0.0.0.0):

```bash
netstat -ano | findstr :3003
```

You should see:
```
TCP    0.0.0.0:3003           0.0.0.0:0              LISTENING
```

### 3. Test Server Connectivity
Test that the server is accessible from the local machine:

```bash
curl http://10.233.249.28:3003/health
```

You should receive a JSON response:
```json
{"status":"OK","timestamp":"2025-11-10T15:38:14.339Z","message":"Server is running"}
```

### 4. Check Windows Firewall
The most common cause of connectivity issues is Windows Firewall blocking the connection. To fix this:

1. Open Windows Defender Firewall
2. Click "Allow an app or feature through Windows Defender Firewall"
3. Click "Change settings"
4. Click "Allow another app..."
5. Browse to your Node.js installation (typically `C:\Program Files\nodejs\node.exe`)
6. Add it to the list and ensure both "Private" and "Public" networks are checked

Alternatively, you can run the following command as Administrator:
```cmd
netsh advfirewall firewall add rule name="Node.js Server" dir=in action=allow program="C:\Program Files\nodejs\node.exe" enable=yes
```

### 5. Mobile Device Setup
If you're using a physical device:

1. Ensure both your computer and mobile device are on the same Wi-Fi network
2. Verify the IP address in the mobile app matches your computer's IP address
3. On Windows, find your IP address by running:
   ```cmd
   ipconfig
   ```
   Look for "IPv4 Address" under your active network connection

### 6. Android Emulator Setup
If you're using an Android emulator:

1. The mobile app should automatically use `10.0.2.2` to connect to your host machine
2. This is already configured in the fallback hosts

### 7. Update Mobile App Configuration
The mobile app configuration is in `services/MongoDBService.ts`:

```typescript
const YOUR_COMPUTER_IP = '10.233.249.28'; // Your actual IP from ipconfig
```

Make sure this matches your computer's actual IP address.

### 8. Test Connectivity from Mobile App
The mobile app has built-in connectivity testing that will automatically try different hosts:

1. Primary host: Your computer's IP
2. Fallback hosts: 10.0.2.2 (Android emulator), 127.0.0.1, localhost

## Troubleshooting Tips

1. **Restart everything**: Stop the server, close the mobile app, and restart both
2. **Check network connection**: Ensure both devices are on the same network
3. **Verify IP address**: Make sure the IP in the mobile app matches your computer's IP
4. **Test with browser**: Try accessing `http://10.233.249.28:3003/health` in your browser
5. **Check antivirus**: Some antivirus software may block Node.js network access

## Common Error Messages and Solutions

### "Network Error"
- Usually indicates firewall or network connectivity issues
- Solution: Check firewall settings and ensure both devices are on the same network

### "Unable to connect to the backend"
- Server may not be running or not accessible
- Solution: Verify server is running and accessible via curl/browser

### "connect ECONNREFUSED"
- Server is not listening on the specified port
- Solution: Ensure server is running and bound to the correct interface

## Verification
After applying the fixes, you should be able to:

1. Access `http://10.233.249.28:3003/health` from your browser
2. See successful connectivity tests in the mobile app logs
3. Log in to the mobile app successfully

If you continue to experience issues, please share the updated logs for further assistance.