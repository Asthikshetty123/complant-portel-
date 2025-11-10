const axios = require('axios');

// Test configuration
const BASE_URL = 'http://localhost:3003';
const TEST_TIMEOUT = 10000; // 10 seconds

// Test users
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

// Test data
const testComplaint = {
  topic: 'Test Complaint',
  description: 'This is a test complaint for system validation',
  course: 'Computer Science',
  category: 'Academics',
  priority: 'Medium'
};

// Test results
let testResults = {
  total: 0,
  passed: 0,
  failed: 0,
  details: []
};

// Helper function to log test results
function logTest(name, passed, details = '') {
  testResults.total++;
  if (passed) {
    testResults.passed++;
    console.log(`✅ ${name}`);
  } else {
    testResults.failed++;
    console.log(`❌ ${name} - ${details}`);
  }
  testResults.details.push({ name, passed, details });
}

// Helper function to delay execution
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Test 1: Server Health Check
async function testServerHealth() {
  console.log('\n🏥 Testing Server Health...');
  
  try {
    const response = await axios.get(`${BASE_URL}/health`, { timeout: TEST_TIMEOUT });
    logTest('Server Health Check', response.status === 200, `Status: ${response.status}`);
    return response.status === 200;
  } catch (error) {
    logTest('Server Health Check', false, error.message);
    return false;
  }
}

// Test 2: User Authentication
async function testAuthentication() {
  console.log('\n🔐 Testing User Authentication...');
  
  let allPassed = true;
  
  for (const [role, credentials] of Object.entries(testUsers)) {
    try {
      const response = await axios.post(`${BASE_URL}/api/login`, {
        email: credentials.email,
        password: credentials.password
      }, { timeout: TEST_TIMEOUT });
      
      const passed = response.status === 200 && response.data.token && response.data.user;
      logTest(`${role.charAt(0).toUpperCase() + role.slice(1)} Login`, passed, 
              passed ? `User ID: ${response.data.user._id}` : 'Login failed');
      
      if (passed) {
        // Store token for later use
        testUsers[role].token = response.data.token;
        testUsers[role].userId = response.data.user._id;
      } else {
        allPassed = false;
      }
    } catch (error) {
      logTest(`${role.charAt(0).toUpperCase() + role.slice(1)} Login`, false, error.message);
      allPassed = false;
    }
  }
  
  return allPassed;
}

// Test 3: User Profile Retrieval
async function testUserProfile() {
  console.log('\n👤 Testing User Profile Retrieval...');
  
  let allPassed = true;
  
  for (const [role, userData] of Object.entries(testUsers)) {
    if (!userData.token) continue; // Skip if login failed
    
    try {
      const response = await axios.get(`${BASE_URL}/api/auth/me`, {
        headers: {
          'Authorization': `Bearer ${userData.token}`
        },
        timeout: TEST_TIMEOUT
      });
      
      const passed = response.status === 200 && response.data._id === userData.userId;
      logTest(`${role.charAt(0).toUpperCase() + role.slice(1)} Profile`, passed,
              passed ? `Name: ${response.data.name}` : 'Profile retrieval failed');
      
      if (!passed) allPassed = false;
    } catch (error) {
      logTest(`${role.charAt(0).toUpperCase() + role.slice(1)} Profile`, false, error.message);
      allPassed = false;
    }
  }
  
  return allPassed;
}

// Test 4: Admin Functionality
async function testAdminFunctionality() {
  console.log('\n👮 Testing Admin Functionality...');
  
  const admin = testUsers.admin;
  if (!admin.token) {
    logTest('Admin Functionality Tests', false, 'Admin login required');
    return false;
  }
  
  let allPassed = true;
  
  // Test get all users
  try {
    const response = await axios.get(`${BASE_URL}/api/users`, {
      headers: {
        'Authorization': `Bearer ${admin.token}`
      },
      timeout: TEST_TIMEOUT
    });
    
    const passed = response.status === 200 && Array.isArray(response.data);
    logTest('Get All Users', passed, passed ? `Found ${response.data.length} users` : 'Failed to get users');
    if (!passed) allPassed = false;
  } catch (error) {
    logTest('Get All Users', false, error.message);
    allPassed = false;
  }
  
  // Test get pending users
  try {
    const response = await axios.get(`${BASE_URL}/api/users/pending`, {
      headers: {
        'Authorization': `Bearer ${admin.token}`
      },
      timeout: TEST_TIMEOUT
    });
    
    const passed = response.status === 200 && Array.isArray(response.data);
    logTest('Get Pending Users', passed, passed ? `Found ${response.data.length} pending users` : 'Failed to get pending users');
    if (!passed) allPassed = false;
  } catch (error) {
    logTest('Get Pending Users', false, error.message);
    allPassed = false;
  }
  
  // Test get all complaints
  try {
    const response = await axios.get(`${BASE_URL}/api/complaints`, {
      headers: {
        'Authorization': `Bearer ${admin.token}`
      },
      timeout: TEST_TIMEOUT
    });
    
    const passed = response.status === 200 && Array.isArray(response.data);
    logTest('Get All Complaints', passed, passed ? `Found ${response.data.length} complaints` : 'Failed to get complaints');
    if (!passed) allPassed = false;
  } catch (error) {
    logTest('Get All Complaints', false, error.message);
    allPassed = false;
  }
  
  return allPassed;
}

// Test 5: Student Complaint Creation
async function testStudentComplaint() {
  console.log('\n📝 Testing Student Complaint Creation...');
  
  const student = testUsers.student;
  if (!student.token) {
    logTest('Student Complaint Creation', false, 'Student login required');
    return false;
  }
  
  try {
    const response = await axios.post(`${BASE_URL}/api/complaints`, testComplaint, {
      headers: {
        'Authorization': `Bearer ${student.token}`
      },
      timeout: TEST_TIMEOUT
    });
    
    const passed = response.status === 201 && response.data._id;
    logTest('Create Complaint', passed, passed ? `Complaint ID: ${response.data._id}` : 'Failed to create complaint');
    
    if (passed) {
      // Store complaint ID for later tests
      testComplaint.id = response.data._id;
    }
    
    return passed;
  } catch (error) {
    logTest('Create Complaint', false, error.message);
    return false;
  }
}

// Test 6: Complaint Retrieval
async function testComplaintRetrieval() {
  console.log('\n🔍 Testing Complaint Retrieval...');
  
  let allPassed = true;
  
  // Test student getting their complaints
  const student = testUsers.student;
  if (student.token && testComplaint.id) {
    try {
      const response = await axios.get(`${BASE_URL}/api/complaints/student/${student.userId}`, {
        headers: {
          'Authorization': `Bearer ${student.token}`
        },
        timeout: TEST_TIMEOUT
      });
      
      const passed = response.status === 200 && Array.isArray(response.data);
      logTest('Student Get Complaints', passed, passed ? `Found ${response.data.length} complaints` : 'Failed to get complaints');
      if (!passed) allPassed = false;
    } catch (error) {
      logTest('Student Get Complaints', false, error.message);
      allPassed = false;
    }
  }
  
  // Test admin getting all complaints
  const admin = testUsers.admin;
  if (admin.token) {
    try {
      const response = await axios.get(`${BASE_URL}/api/complaints`, {
        headers: {
          'Authorization': `Bearer ${admin.token}`
        },
        timeout: TEST_TIMEOUT
      });
      
      const passed = response.status === 200 && Array.isArray(response.data);
      logTest('Admin Get All Complaints', passed, passed ? `Found ${response.data.length} complaints` : 'Failed to get complaints');
      if (!passed) allPassed = false;
    } catch (error) {
      logTest('Admin Get All Complaints', false, error.message);
      allPassed = false;
    }
  }
  
  return allPassed;
}

// Test 7: Complaint Status Update
async function testComplaintStatusUpdate() {
  console.log('\n🔄 Testing Complaint Status Update...');
  
  if (!testComplaint.id) {
    logTest('Complaint Status Update', false, 'Complaint ID required');
    return false;
  }
  
  const admin = testUsers.admin;
  if (!admin.token) {
    logTest('Complaint Status Update', false, 'Admin login required');
    return false;
  }
  
  try {
    const response = await axios.patch(`${BASE_URL}/api/complaints/${testComplaint.id}/status`, 
      { status: 'in_progress' },
      {
        headers: {
          'Authorization': `Bearer ${admin.token}`
        },
        timeout: TEST_TIMEOUT
      }
    );
    
    const passed = response.status === 200 && response.data.status === 'in_progress';
    logTest('Update Complaint Status', passed, passed ? `Status: ${response.data.status}` : 'Failed to update status');
    return passed;
  } catch (error) {
    logTest('Update Complaint Status', false, error.message);
    return false;
  }
}

// Test 8: Complaint Reply
async function testComplaintReply() {
  console.log('\n💬 Testing Complaint Reply...');
  
  if (!testComplaint.id) {
    logTest('Complaint Reply', false, 'Complaint ID required');
    return false;
  }
  
  const admin = testUsers.admin;
  if (!admin.token) {
    logTest('Complaint Reply', false, 'Admin login required');
    return false;
  }
  
  const replyMessage = 'This is a test reply from admin';
  
  try {
    const response = await axios.post(`${BASE_URL}/api/complaints/${testComplaint.id}/reply`,
      { message: replyMessage },
      {
        headers: {
          'Authorization': `Bearer ${admin.token}`
        },
        timeout: TEST_TIMEOUT
      }
    );
    
    const passed = response.status === 200 && response.data.replies && response.data.replies.length > 0;
    logTest('Add Complaint Reply', passed, passed ? `Reply added` : 'Failed to add reply');
    return passed;
  } catch (error) {
    logTest('Add Complaint Reply', false, error.message);
    return false;
  }
}

// Test 9: Weekly Complaint Count
async function testWeeklyComplaintCount() {
  console.log('\n📅 Testing Weekly Complaint Count...');
  
  const student = testUsers.student;
  if (!student.token) {
    logTest('Weekly Complaint Count', false, 'Student login required');
    return false;
  }
  
  try {
    const response = await axios.get(`${BASE_URL}/api/complaints/student/${student.userId}/weekly-count`, {
      headers: {
        'Authorization': `Bearer ${student.token}`
      },
      timeout: TEST_TIMEOUT
    });
    
    const passed = response.status === 200 && typeof response.data.count === 'number';
    logTest('Get Weekly Complaint Count', passed, passed ? `Count: ${response.data.count}` : 'Failed to get count');
    return passed;
  } catch (error) {
    logTest('Get Weekly Complaint Count', false, error.message);
    return false;
  }
}

// Test 10: Exceeded Limit Check
async function testExceededLimitCheck() {
  console.log('\n📈 Testing Exceeded Limit Check...');
  
  const admin = testUsers.admin;
  const student = testUsers.student;
  
  if (!admin.token || !student.userId) {
    logTest('Exceeded Limit Check', false, 'Admin login and student ID required');
    return false;
  }
  
  try {
    const response = await axios.get(`${BASE_URL}/api/complaints/student/${student.userId}/exceeded-limit`, {
      headers: {
        'Authorization': `Bearer ${admin.token}`
      },
      timeout: TEST_TIMEOUT
    });
    
    const passed = response.status === 200 && typeof response.data.exceeded === 'boolean';
    logTest('Check Student Exceeded Limit', passed, 
            passed ? `Exceeded: ${response.data.exceeded}` : 'Failed to check limit');
    return passed;
  } catch (error) {
    logTest('Check Student Exceeded Limit', false, error.message);
    return false;
  }
}

// Main test function
async function runFullSystemTest() {
  console.log('🚀 STARTING FULL SYSTEM TEST');
  console.log('===========================');
  
  try {
    // Wait a moment for server to be ready
    await delay(1000);
    
    // Run all tests
    const tests = [
      testServerHealth,
      testAuthentication,
      testUserProfile,
      testAdminFunctionality,
      testStudentComplaint,
      testComplaintRetrieval,
      testComplaintStatusUpdate,
      testComplaintReply,
      testWeeklyComplaintCount,
      testExceededLimitCheck
    ];
    
    for (const test of tests) {
      await test();
      // Add a small delay between tests
      await delay(500);
    }
    
    // Print final summary
    console.log('\n📊 TEST SUMMARY');
    console.log('===============');
    console.log(`Total Tests: ${testResults.total}`);
    console.log(`Passed: ${testResults.passed}`);
    console.log(`Failed: ${testResults.failed}`);
    
    if (testResults.total > 0) {
      const successRate = ((testResults.passed / testResults.total) * 100).toFixed(1);
      console.log(`Success Rate: ${successRate}%`);
    }
    
    if (testResults.failed === 0) {
      console.log('\n🎉 ALL TESTS PASSED! The system is working correctly.');
    } else {
      console.log(`\n⚠️  ${testResults.failed} test(s) failed. Please check the output above.`);
    }
    
    // Print detailed results
    console.log('\n📋 DETAILED RESULTS:');
    testResults.details.forEach(detail => {
      console.log(`  ${detail.passed ? '✅' : '❌'} ${detail.name}${detail.details ? ` - ${detail.details}` : ''}`);
    });
    
  } catch (error) {
    console.error('❌ TEST EXECUTION FAILED:', error.message);
  }
}

// Run the tests
runFullSystemTest();