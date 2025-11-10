const axios = require('axios');

// Test credentials
const testUsers = {
  admin: {
    email: 'asthikshetty9999@gmail.com',
    password: 'Asthik@9901'
  },
  professor: {
    email: 'professor@college.edu',
    password: 'prof123',
    name: 'Test Professor',
    department: 'Computer Science'
  },
  student: {
    email: 'student@college.edu',
    password: 'student123',
    name: 'Test Student',
    course: 'Computer Science',
    collegeId: 'STU001'
  }
};

async function setupUsers() {
  console.log('🔧 SETTING UP USERS WITH CORRECT ENDPOINTS\n');
  
  try {
    // Test 1: Admin login
    console.log('1️⃣ Testing Admin Login...');
    const adminLogin = await axios.post('http://localhost:3003/api/login', {
      email: testUsers.admin.email,
      password: testUsers.admin.password
    });
    
    console.log('   ✅ Admin Login Successful');
    
    // Test 2: Create professor account
    console.log('\n2️⃣ Creating Professor Account...');
    try {
      const professorResponse = await axios.post('http://localhost:3003/api/register/professor', {
        name: testUsers.professor.name,
        email: testUsers.professor.email,
        password: testUsers.professor.password,
        department: testUsers.professor.department
      });
      
      console.log('   ✅ Professor Registration Request Sent');
      console.log('   🆔 Professor ID:', professorResponse.data.user._id);
    } catch (error) {
      console.log('   ⚠️ Professor registration response:', error.response?.data?.message || error.message);
    }
    
    // Test 3: Create student account
    console.log('\n3️⃣ Creating Student Account...');
    try {
      const studentResponse = await axios.post('http://localhost:3003/api/register/student', {
        name: testUsers.student.name,
        email: testUsers.student.email,
        password: testUsers.student.password,
        course: testUsers.student.course,
        collegeId: testUsers.student.collegeId
      });
      
      console.log('   ✅ Student Registration Request Sent');
      console.log('   🆔 Student ID:', studentResponse.data.user._id);
    } catch (error) {
      console.log('   ⚠️ Student registration response:', error.response?.data?.message || error.message);
    }
    
    // Test 4: Check pending users (admin only)
    console.log('\n4️⃣ Checking Pending Users...');
    try {
      const pendingUsers = await axios.get('http://localhost:3003/api/users/pending', {
        headers: {
          'Authorization': `Bearer ${adminLogin.data.token}`
        }
      });
      
      console.log('   ✅ Pending Users Retrieved');
      console.log('   📋 Pending users count:', pendingUsers.data.length);
    } catch (error) {
      console.log('   ⚠️ Pending users check failed:', error.response?.data?.message || error.message);
    }
    
    console.log('\n🎉 USER SETUP COMPLETE!');
    console.log('✅ Admin account working');
    console.log('✅ Professor and student registration requests sent');
    console.log('⚠️  Note: Accounts may need admin approval in the mobile app');
    console.log('\n📱 Test these credentials in the mobile app:');
    console.log('   - Admin:', testUsers.admin.email, '/', testUsers.admin.password);
    console.log('   - Professor:', testUsers.professor.email, '/', testUsers.professor.password);
    console.log('   - Student:', testUsers.student.email, '/', testUsers.student.password);
    
  } catch (error) {
    console.error('❌ USER SETUP FAILED:', error.message);
    if (error.response) {
      console.error('   📊 Status:', error.response.status);
      console.error('   📋 Response:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

setupUsers();