# Testing Guide for Complaint Portal

This guide explains how to test all admin, student, and professor functionalities in the complaint portal application.

## Prerequisites

1. Ensure the backend server is running on port 3003
2. Ensure test user accounts exist in the database
3. Install all dependencies with `npm install`

## Test Scripts

### 1. Basic Role Testing
Tests login and basic functionality for all roles.

```bash
npm run test-roles
```

### 2. Comprehensive Role Testing
Detailed testing of all API endpoints for each role.

```bash
npm run test-comprehensive
```

### 3. Mobile Screen Testing
Verifies that all mobile app screens have working API endpoints.

```bash
npm run test-screens
```

## Manual Testing Instructions

### Admin Role Testing

1. **Login as Admin**
   - Email: asthikshetty9999@gmail.com
   - Password: Asthik@9901

2. **Test Admin Screens**
   - Dashboard: Verify analytics and statistics display
   - User Management: 
     - View all users
     - Approve pending users
     - Delete users
   - Complaint Management:
     - View all complaints
     - Assign complaints to professors
     - Update complaint status
   - Analytics Dashboard:
     - View complaint statistics
     - View trend analysis
   - Exceeded Limit Students:
     - View students who exceeded complaint limits
   - Schedule Meeting:
     - Schedule meetings with students
   - Send Meeting Request:
     - Send meeting requests to students
   - Profile:
     - Update profile information

### Professor Role Testing

1. **Login as Professor**
   - Email: professor@college.edu
   - Password: prof123

2. **Test Professor Screens**
   - Dashboard: 
     - View assigned complaints
     - View complaint statistics
   - Complaint Details:
     - View complaint details
     - Add replies to complaints
     - Update complaint status
   - Profile:
     - Update profile information

### Student Role Testing

1. **Login as Student**
   - Email: student@college.edu
   - Password: student123

2. **Test Student Screens**
   - Dashboard:
     - View submitted complaints
     - View complaint status
   - Add Complaint:
     - Submit a new complaint
     - Attach files to complaints
   - Complaint Details:
     - View complaint details
     - View professor replies
   - Schedule Meeting:
     - Request meetings with admin
   - Profile:
     - Update profile information

## Mobile App Testing

1. Start the Expo development server:
   ```bash
   npm run expo
   ```

2. Open Expo Go app on your mobile device

3. Scan the QR code displayed in the terminal

4. Test navigation through all screens for each role

## Troubleshooting

### Common Issues

1. **Server Not Running**
   - Start the server with: `npm start`

2. **Test Accounts Not Found**
   - Create test accounts using the setup scripts:
     ```bash
     node create-users.js
     ```

3. **API Connection Errors**
   - Verify the server is running on port 3003
   - Check network connectivity
   - Ensure firewall is not blocking the connection

### Test Account Credentials

- **Admin**: 
  - Email: asthikshetty9999@gmail.com
  - Password: Asthik@9901

- **Professor**:
  - Email: professor@college.edu
  - Password: prof123

- **Student**:
  - Email: student@college.edu
  - Password: student123

## Automated Testing Results

The automated tests will provide detailed output showing:
- Which tests passed/failed
- Response times for API calls
- Error messages for failed tests
- Overall success rates for each role

## Continuous Integration

For CI/CD pipelines, use the comprehensive test script:
```bash
npm run test-comprehensive
```

This will provide detailed results that can be parsed by CI systems.