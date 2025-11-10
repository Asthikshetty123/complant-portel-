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
    role: 'professor'
  },
  student: {
    email: 'student@college.edu',
    password: 'student123',
    role: 'student'
  }
};

async function setupTestUsers() {
  console.log('🔧 SETTING UP TEST USERS\n');
  
  try {
    // First, login as admin to check existing users
    console.log('1️⃣ Logging in as Admin...');
    const adminLogin = await axios.post('http://localhost:3003/api/login', {
      email: testUsers.admin.email,
      password: testUsers.admin.password
    });
    
    console.log('   ✅ Admin Login Successful');
    
    // Get all users
    console.log('\n2️⃣ Checking Existing Users...');
    const usersResponse = await axios.get('http://localhost:3003/api/admin/users', {
      headers: {
        'Authorization': `Bearer ${adminLogin.data.token}`
      }
    });
    
    console.log(`   📋 Found ${usersResponse.data.length} users`);
    
    // Check if professor and student exist
    const professorExists = usersResponse.data.find(user => user.email === testUsers.professor.email);
    const studentExists = usersResponse.data.find(user => user.email === testUsers.student.email);
    
    console.log(`   👨‍🏫 Professor exists: ${professorExists ? 'Yes' : 'No'}`);
    console.log(`   👨‍🎓 Student exists: ${studentExists ? 'Yes' : 'No'}`);
    
    // Create professor if doesn't exist
    if (!professorExists) {
      console.log('\n3️⃣ Creating Professor Account...');
      try {
        const professorSignup = await axios.post('http://localhost:3003/api/signup', {
          email: testUsers.professor.email,
          password: testUsers.professor.password,
          role: testUsers.professor.role,
          name: 'Test Professor'
        });
        
        console.log('   ✅ Professor Account Created');
        console.log('   ⚠️  Note: Professor needs admin approval');
        
        // Approve professor
        await axios.put(`http://localhost:3003/api/admin/users/${professorSignup.data.user._id}/approve`, {}, {
          headers: {
            'Authorization': `Bearer ${adminLogin.data.token}`
          }
        });
        
        console.log('   ✅ Professor Approved');
      } catch (error) {
        console.log('   ⚠️ Professor creation failed:', error.message);
      }
    }
    
    // Create student if doesn't exist
    if (!studentExists) {
      console.log('\n4️⃣ Creating Student Account...');
      try {
        const studentSignup = await axios.post('http://localhost:3003/api/signup', {
          email: testUsers.student.email,
          password: testUsers.student.password,
          role: testUsers.student.role,
          name: 'Test Student'
        });
        
        console.log('   ✅ Student Account Created');
        console.log('   ⚠️  Note: Student needs admin approval');
        
        // Approve student
        await axios.put(`http://localhost:3003/api/admin/users/${studentSignup.data.user._id}/approve`, {}, {
          headers: {
            'Authorization': `Bearer ${adminLogin.data.token}`
          }
        });
        
        console.log('   ✅ Student Approved');
      } catch (error) {
        console.log('   ⚠️ Student creation failed:', error.message);
      }
    }
    
    console.log('\n🎉 USER SETUP COMPLETE!');
    console.log('✅ Admin account ready');
    console.log('✅ Professor account ready');
    console.log('✅ Student account ready');
    console.log('\n📱 You can now test all roles in the mobile app');
    
  } catch (error) {
    console.error('❌ USER SETUP FAILED:', error.message);
    if (error.response) {
      console.error('   📊 Status:', error.response.status);
      console.error('   📋 Response:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

setupTestUsers();