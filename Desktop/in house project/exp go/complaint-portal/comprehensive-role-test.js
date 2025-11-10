const axios = require('axios');

// Test credentials - Update these with actual test accounts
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

// Test results storage
const testResults = {
  admin: { passed: 0, failed: 0, tests: [] },
  professor: { passed: 0, failed: 0, tests: [] },
  student: { passed: 0, failed: 0, tests: [] }
};

// Function to log test results
function logTestResult(role, testName, passed, details = '') {
  const result = { name: testName, passed, details };
  testResults[role].tests.push(result);
  if (passed) {
    testResults[role].passed++;
    console.log(`   ✅ ${testName}`);
  } else {
    testResults[role].failed++;
    console.log(`   ❌ ${testName} - ${details}`);
  }
}

// Function to test login
async function testLogin(role, credentials) {
  try {
    const response = await axios.post(`${BASE_URL}/api/login`, {
      email: credentials.email,
      password: credentials.password
    });
    
    if (response.data && response.data.token && response.data.user) {
      logTestResult(role, 'Login', true);
      return { token: response.data.token, user: response.data.user };
    } else {
      logTestResult(role, 'Login', false, 'Invalid response format');
      return null;
    }
  } catch (error) {
    logTestResult(role, 'Login', false, error.response?.data?.message || error.message);
    return null;
  }
}

// Function to test user profile retrieval
async function testGetProfile(role, token) {
  try {
    const response = await axios.get(`${BASE_URL}/api/auth/me`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (response.data && response.data._id) {
      logTestResult(role, 'Get Profile', true);
      return response.data;
    } else {
      logTestResult(role, 'Get Profile', false, 'Invalid profile data');
      return null;
    }
  } catch (error) {
    logTestResult(role, 'Get Profile', false, error.response?.data?.message || error.message);
    return null;
  }
}

// Admin-specific tests
async function testAdminFunctionality(token) {
  console.log('\n   🧪 Testing Admin Functionality...');
  
  // Test get all users
  try {
    const response = await axios.get(`${BASE_URL}/api/users`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    logTestResult('admin', 'Get All Users', true, `Found ${response.data.length} users`);
  } catch (error) {
    logTestResult('admin', 'Get All Users', false, error.response?.data?.message || error.message);
  }
  
  // Test get pending users
  try {
    const response = await axios.get(`${BASE_URL}/api/users/pending`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    logTestResult('admin', 'Get Pending Users', true, `Found ${response.data.length} pending users`);
  } catch (error) {
    logTestResult('admin', 'Get Pending Users', false, error.response?.data?.message || error.message);
  }
  
  // Test get all complaints
  try {
    const response = await axios.get(`${BASE_URL}/api/complaints`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    logTestResult('admin', 'Get All Complaints', true, `Found ${response.data.length} complaints`);
  } catch (error) {
    logTestResult('admin', 'Get All Complaints', false, error.response?.data?.message || error.message);
  }
  
  // Test check student exceeded limit (admin only feature)
  try {
    // We'll test this with the student ID we know exists
    const usersResponse = await axios.get(`${BASE_URL}/api/users`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    const studentUser = usersResponse.data.find(user => user.role === 'student');
    if (studentUser) {
      const response = await axios.get(`${BASE_URL}/api/complaints/student/${studentUser._id}/exceeded-limit`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      logTestResult('admin', 'Check Student Exceeded Limit', true, `Student ${studentUser.email} exceeded: ${response.data.exceeded}`);
    } else {
      logTestResult('admin', 'Check Student Exceeded Limit', false, 'No student user found to test');
    }
  } catch (error) {
    logTestResult('admin', 'Check Student Exceeded Limit', false, error.response?.data?.message || error.message);
  }
}

// Professor-specific tests
async function testProfessorFunctionality(token, userId) {
  console.log('\n   🧪 Testing Professor Functionality...');
  
  // Test get professor complaints
  try {
    const response = await axios.get(`${BASE_URL}/api/complaints/professor/${userId}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    logTestResult('professor', 'Get Professor Complaints', true, `Found ${response.data.length} complaints`);
  } catch (error) {
    logTestResult('professor', 'Get Professor Complaints', false, error.response?.data?.message || error.message);
  }
}

// Student-specific tests
async function testStudentFunctionality(token, userId) {
  console.log('\n   🧪 Testing Student Functionality...');
  
  // Test get student complaints
  try {
    const response = await axios.get(`${BASE_URL}/api/complaints/student/${userId}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    logTestResult('student', 'Get Student Complaints', true, `Found ${response.data.length} complaints`);
  } catch (error) {
    logTestResult('student', 'Get Student Complaints', false, error.response?.data?.message || error.message);
  }
  
  // Test weekly complaint count
  try {
    const response = await axios.get(`${BASE_URL}/api/complaints/student/${userId}/weekly-count`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    logTestResult('student', 'Get Weekly Complaint Count', true, `Count: ${response.data.count}`);
  } catch (error) {
    logTestResult('student', 'Get Weekly Complaint Count', false, error.response?.data?.message || error.message);
  }
  
  // Test that student cannot access exceeded limit endpoint (expected behavior)
  try {
    const response = await axios.get(`${BASE_URL}/api/complaints/student/${userId}/exceeded-limit`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    // If we get here, it's unexpected - this should be denied
    logTestResult('student', 'Check Exceeded Limit (Should be Denied)', false, 'Endpoint should require admin privileges');
  } catch (error) {
    // This is expected - students should not be able to access this
    const errorMessage = error.response?.data?.message || error.message;
    if (errorMessage.includes('access') || errorMessage.includes('permission') || errorMessage.includes('denied')) {
      logTestResult('student', 'Check Exceeded Limit (Correctly Denied)', true, 'Students cannot access admin-only endpoint');
    } else {
      logTestResult('student', 'Check Exceeded Limit', false, errorMessage);
    }
  }
}

// Main test function
async function testAllRoles() {
  console.log('🧪 COMPREHENSIVE ROLE FUNCTIONALITY TEST\n');
  
  try {
    // Test each role
    for (const [role, credentials] of Object.entries(testUsers)) {
      console.log(`\n${role === 'admin' ? '1️⃣' : role === 'professor' ? '2️⃣' : '3️⃣'} Testing ${role.charAt(0).toUpperCase() + role.slice(1)} Functionality...`);
      
      // Test login
      const loginResult = await testLogin(role, credentials);
      if (!loginResult) continue;
      
      const { token, user } = loginResult;
      
      // Test get profile
      const profile = await testGetProfile(role, token);
      if (!profile) continue;
      
      // Role-specific tests
      switch (role) {
        case 'admin':
          await testAdminFunctionality(token);
          break;
          
        case 'professor':
          await testProfessorFunctionality(token, profile._id);
          break;
          
        case 'student':
          await testStudentFunctionality(token, profile._id);
          break;
      }
    }
    
    // Print summary
    console.log('\n📊 TEST SUMMARY');
    console.log('================');
    
    for (const [role, results] of Object.entries(testResults)) {
      const total = results.passed + results.failed;
      const percentage = total > 0 ? ((results.passed / total) * 100).toFixed(1) : 0;
      console.log(`\n${role.toUpperCase()} Role:`);
      console.log(`   Total Tests: ${total}`);
      console.log(`   Passed: ${results.passed}`);
      console.log(`   Failed: ${results.failed}`);
      console.log(`   Success Rate: ${percentage}%`);
    }
    
    console.log('\n🎉 COMPREHENSIVE TESTING COMPLETED!');
    
  } catch (error) {
    console.error('❌ TESTING FAILED:', error.message);
  }
}

// Run the tests
testAllRoles();