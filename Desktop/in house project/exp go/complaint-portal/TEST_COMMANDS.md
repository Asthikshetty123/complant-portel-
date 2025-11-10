# Test Commands for Complaint Portal

This document lists all available test commands for the Complaint Portal application.

## Server Tests

### Start Development Server
```bash
npm run dev-server
```

### Test Server Connectivity
```bash
npm run test-connectivity
```

## User Role Tests

### Test All User Roles (Basic)
```bash
npm run test-roles
```

### Comprehensive Role Functionality Test
```bash
npm run test-comprehensive
```

### Full System Test (All Features)
```bash
npm run test-full
```

## Mobile App Tests

### Test Mobile Screens
```bash
npm run test-screens
```

### Start Mobile Development Server
```bash
npm run expo
```

## Test Descriptions

1. **test-roles**: Basic login test for all user roles (admin, professor, student)
2. **test-comprehensive**: Detailed functionality test for each user role
3. **test-full**: Complete end-to-end test of all system features
4. **test-screens**: API endpoint verification for all mobile app screens
5. **test-connectivity**: Server connectivity verification on all interfaces

## Running Tests

To run any test, make sure the server is running first:
```bash
npm run dev-server
```

Then in another terminal, run the desired test command:
```bash
npm run test-full
```