const axios = require('axios');

// Test script to verify all mobile app screens and navigation
console.log('📱 MOBILE APP SCREEN VERIFICATION TEST\n');

// Test credentials
const testUsers = {
  admin: {
    email: 'asthikshetty9999@gmail.com',
    password: 'Asthik@9901',
    role: 'admin'
  },
  professor: {
    email: 'professor@college.edu',
    password: 'prof123',
    role: 'professor'
  },
  student: {
    email: 'student@college.edu',
    password: 'student123',
    role: 'student'
  }
};

// Base URL for the API
const BASE_URL = 'http://localhost:3003';

// Function to test API endpoints
async function testEndpoint(url, token, description, expectedToFail = false) {
  try {
    const response = await axios.get(url, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    if (expectedToFail) {
      console.log(`   ⚠️ ${description} - Unexpectedly succeeded (should be denied)`);
      return response.data;
    } else {
      console.log(`   ✅ ${description} - Success`);
      return response.data;
    }
  } catch (error) {
    if (expectedToFail) {
      const errorMessage = error.response?.data?.message || error.message;
      if (errorMessage.includes('access') || errorMessage.includes('permission') || errorMessage.includes('denied')) {
        console.log(`   ✅ ${description} - Correctly denied (as expected)`);
        return null;
      } else {
        console.log(`   ❌ ${description} - ${errorMessage}`);
        return null;
      }
    } else {
      console.log(`   ❌ ${description} - ${error.response?.data?.message || error.message}`);
      return null;
    }
  }
}

// Test all screens for each role
async function testAllScreens() {
  console.log('Testing all mobile app screens for each user role...\n');
  
  for (const [role, credentials] of Object.entries(testUsers)) {
    console.log(`${role === 'admin' ? '1️⃣' : role === 'professor' ? '2️⃣' : '3️⃣'} ${role.toUpperCase()} ROLE SCREENS:`);
    
    try {
      // Login
      const loginResponse = await axios.post(`${BASE_URL}/api/login`, {
        email: credentials.email,
        password: credentials.password
      });
      
      const token = loginResponse.data.token;
      const userId = loginResponse.data.user._id;
      
      console.log(`   🔐 Login successful for ${credentials.email}`);
      
      // Test screens based on role
      switch (role) {
        case 'admin':
          console.log('\n   📱 ADMIN SCREENS TEST:');
          await testEndpoint(`${BASE_URL}/api/users`, token, 'User Management Screen');
          await testEndpoint(`${BASE_URL}/api/users/pending`, token, 'Pending Users');
          await testEndpoint(`${BASE_URL}/api/complaints`, token, 'Complaint Management Screen');
          // Test the exceeded limit endpoint that only admins can access
          await testEndpoint(`${BASE_URL}/api/complaints/student/${userId}/exceeded-limit`, token, 'Exceeded Limit Check (Admin Only)');
          break;
          
        case 'professor':
          console.log('\n   📱 PROFESSOR SCREENS TEST:');
          await testEndpoint(`${BASE_URL}/api/complaints/professor/${userId}`, token, 'Professor Dashboard - Complaints');
          break;
          
        case 'student':
          console.log('\n   📱 STUDENT SCREENS TEST:');
          await testEndpoint(`${BASE_URL}/api/complaints/student/${userId}`, token, 'Student Dashboard - My Complaints');
          await testEndpoint(`${BASE_URL}/api/complaints/student/${userId}/weekly-count`, token, 'Weekly Complaint Count');
          // This endpoint should be denied for students (only admins can access)
          await testEndpoint(`${BASE_URL}/api/complaints/student/${userId}/exceeded-limit`, token, 'Exceeded Limit Check (Admin Only)', true);
          break;
      }
      
    } catch (error) {
      console.log(`   ❌ Login failed for ${role}:`, error.response?.data?.message || error.message);
    }
    
    console.log(''); // Empty line for spacing
  }
  
  console.log('📋 MOBILE APP SCREEN VERIFICATION COMPLETE');
  console.log('\n📝 NOTE: This test verifies API endpoints for each screen.');
  console.log('   For complete UI testing, use Expo/React Native testing tools.');
  console.log('\n📱 MOBILE APP TESTING INSTRUCTIONS:');
  console.log('   1. Start the Expo development server: npm run expo');
  console.log('   2. Open Expo Go app on your phone');
  console.log('   3. Scan the QR code provided by Expo');
  console.log('   4. Test navigation through all screens:');
  console.log('      🟢 ADMIN SCREENS:');
  console.log('         - Admin Dashboard');
  console.log('         - User Management');
  console.log('         - Complaint Management');
  console.log('         - Analytics Dashboard');
  console.log('         - Exceeded Limit Students');
  console.log('         - Schedule Meeting');
  console.log('         - Send Meeting Request');
  console.log('         - Profile Screen');
  console.log('      🟡 PROFESSOR SCREENS:');
  console.log('         - Professor Dashboard');
  console.log('         - Complaint Details');
  console.log('         - Profile Screen');
  console.log('      🔵 STUDENT SCREENS:');
  console.log('         - Student Dashboard');
  console.log('         - Add Complaint');
  console.log('         - Complaint Details');
  console.log('         - Schedule Meeting');
  console.log('         - Profile Screen');
}

// Run the screen tests
testAllScreens();