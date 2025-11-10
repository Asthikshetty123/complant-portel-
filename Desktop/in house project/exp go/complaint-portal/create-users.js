const axios = require('axios');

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
    role: 'professor',
    name: 'Test Professor'
  },
  student: {
    email: 'student@college.edu',
    password: 'student123',
    role: 'student',
    name: 'Test Student'
  }
};

async function createTestUsers() {
  console.log('🔧 CREATING TEST USERS\n');
  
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
      const professorSignup = await axios.post('http://localhost:3003/api/signup', {
        email: testUsers.professor.email,
        password: testUsers.professor.password,
        role: testUsers.professor.role,
        name: testUsers.professor.name
      });
      
      console.log('   ✅ Professor Signup Request Sent');
      console.log('   🆔 Professor ID:', professorSignup.data.user._id);
    } catch (error) {
      console.log('   ⚠️ Professor signup response:', error.response?.data?.message || error.message);
    }
    
    // Test 3: Create student account
    console.log('\n3️⃣ Creating Student Account...');
    try {
      const studentSignup = await axios.post('http://localhost:3003/api/signup', {
        email: testUsers.student.email,
        password: testUsers.student.password,
        role: testUsers.student.role,
        name: testUsers.student.name
      });
      
      console.log('   ✅ Student Signup Request Sent');
      console.log('   🆔 Student ID:', studentSignup.data.user._id);
    } catch (error) {
      console.log('   ⚠️ Student signup response:', error.response?.data?.message || error.message);
    }
    
    // Test 4: Try to login as professor (might fail if not approved)
    console.log('\n4️⃣ Testing Professor Login (may fail if not approved)...');
    try {
      const professorLogin = await axios.post('http://localhost:3003/api/login', {
        email: testUsers.professor.email,
        password: testUsers.professor.password
      });
      
      console.log('   ✅ Professor Login Successful');
    } catch (error) {
      console.log('   ⚠️ Professor login failed (likely needs approval):', error.response?.data?.message || error.message);
    }
    
    // Test 5: Try to login as student (might fail if not approved)
    console.log('\n5️⃣ Testing Student Login (may fail if not approved)...');
    try {
      const studentLogin = await axios.post('http://localhost:3003/api/login', {
        email: testUsers.student.email,
        password: testUsers.student.password
      });
      
      console.log('   ✅ Student Login Successful');
    } catch (error) {
      console.log('   ⚠️ Student login failed (likely needs approval):', error.response?.data?.message || error.message);
    }
    
    console.log('\n🎉 USER CREATION TEST COMPLETE!');
    console.log('✅ Admin account working');
    console.log('✅ Professor and student signup requests sent');
    console.log('⚠️  Note: Professor and student accounts may need admin approval');
    console.log('\n📱 Test these credentials in the mobile app:');
    console.log('   - Admin:', testUsers.admin.email, '/', testUsers.admin.password);
    console.log('   - Professor:', testUsers.professor.email, '/', testUsers.professor.password);
    console.log('   - Student:', testUsers.student.email, '/', testUsers.student.password);
    
  } catch (error) {
    console.error('❌ USER CREATION TEST FAILED:', error.message);
    if (error.response) {
      console.error('   📊 Status:', error.response.status);
      console.error('   📋 Response:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

createTestUsers();